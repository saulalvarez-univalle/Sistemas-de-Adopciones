package com.redhuella.android.data

import com.google.firebase.Timestamp
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.DocumentSnapshot
import com.google.firebase.firestore.FieldValue
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.ListenerRegistration
import com.google.firebase.firestore.MetadataChanges
import com.google.firebase.firestore.Source
import kotlinx.coroutines.tasks.await

data class UserProfile(
    val uid: String,
    val nombreCompleto: String,
    val email: String,
    val telefono: String,
    val rol: String,
    val estadoCuenta: String,
    val departamentoId: String = "",
    val municipioId: String = ""
)

data class Pet(
    val id: String,
    val nombre: String,
    val descripcion: String,
    val especieId: String,
    val raza: String,
    val edadAproximada: String,
    val edadCategoria: String,
    val tamano: String,
    val sexo: String,
    val fotosUrls: List<String>,
    val departamentoId: String,
    val municipioId: String,
    val albergueId: String,
    val estadoAdopcion: String,
    val especieNombre: String = especieId
)

data class Shelter(
    val id: String,
    val nombre: String,
    val descripcion: String,
    val direccion: String,
    val telefono: String,
    val horarios: String,
    val departamentoId: String,
    val municipioId: String,
    val logoUrl: String,
    val latitud: String,
    val longitud: String,
    // Nombres legibles del catálogo territorial; los ID quedan para filtrar.
    val municipioNombre: String = municipioId,
    val departamentoNombre: String = departamentoId
)

data class AdoptionRequest(
    val id: String,
    val pet: Pet?,
    val estado: String,
    val observaciones: String,
    val fechaMillis: Long
)

data class LostPetAlert(
    val id: String,
    val type: String,
    val petName: String,
    val description: String,
    val area: String,
    val incidentDate: String,
    val contactPhone: String,
    val photoUrl: String,
    val publishedAt: Timestamp?,
    val userId: String
) {
    val title: String
        get() = if (type == "Encontrada") "Encontraron a $petName" else "Se perdió $petName"
}

object FirebaseRepository {
    private val auth: FirebaseAuth by lazy { FirebaseAuth.getInstance() }
    private val db: FirebaseFirestore by lazy { FirebaseFirestore.getInstance() }

    fun currentUid(): String? = auth.currentUser?.uid

    suspend fun register(
        nombreCompleto: String,
        email: String,
        telefono: String,
        password: String
    ): UserProfile {
        val result = auth.createUserWithEmailAndPassword(email, password).await()
        val user = result.user ?: error("Firebase no devolvió la cuenta creada.")
        val profile = hashMapOf(
            "uid" to user.uid,
            "nombreCompleto" to nombreCompleto,
            "email" to email,
            "telefono" to telefono,
            "rol" to "Adoptante",
            "departamentoId" to "",
            "municipioId" to "",
            "fechaRegistro" to FieldValue.serverTimestamp(),
            "estadoCuenta" to "Activo"
        )

        try {
            db.collection("users").document(user.uid).set(profile).await()
        } catch (exception: Exception) {
            runCatching { user.delete().await() }
            auth.signOut()
            throw exception
        }

        return UserProfile(user.uid, nombreCompleto, email, telefono, "Adoptante", "Activo")
    }

    suspend fun signIn(email: String, password: String): UserProfile {
        val user = auth.signInWithEmailAndPassword(email, password).await().user
            ?: error("No se encontró la cuenta.")
        val document = db.collection("users").document(user.uid).get().await()
        if (!document.exists()) {
            auth.signOut()
            error("Tu cuenta no tiene un perfil en Red Huella.")
        }
        val profile = document.toUserProfile()
        if (profile.rol != "Adoptante") {
            auth.signOut()
            error("La aplicación móvil está habilitada solo para adoptantes. Ingresa desde la página web para administrar tu cuenta.")
        }
        if (profile.estadoCuenta != "Activo") {
            auth.signOut()
            error("Esta cuenta no está activa. Comunícate con la administración de Red Huella.")
        }
        return profile
    }

    suspend fun loadProfile(uid: String): UserProfile =
        db.collection("users").document(uid).get().await().toUserProfile()

    fun signOut() {
        auth.signOut()
    }

    suspend fun loadPets(): List<Pet> {
        val nombresEspecies = db.collection("especies").get().await().documents
            .associate { it.id to it.string("nombre") }
        val refugiosVisibles = db.collection("albergues")
            .whereEqualTo("estadoVerificacion", "Verificado")
            .get().await().documents
            .filter { it.getBoolean("activo") != false }
            .map { it.id }.toSet()
        return db.collection("mascotas").get().await().documents
            .filter { it.getBoolean("activo") != false }
            .mapNotNull { it.toPet() }
            .map { it.copy(especieNombre = nombresEspecies[it.especieId] ?: it.especieId) }
            .filter { it.albergueId in refugiosVisibles && it.estadoAdopcion in setOf("Disponible", "En proceso") }
            .sortedBy { it.nombre.lowercase() }
    }

    suspend fun loadShelters(): List<Shelter> {
        val municipios = db.collection("municipios").get().await().documents
            .associate { it.id to it.string("nombre") }
        val departamentos = db.collection("departamentos").get().await().documents
            .associate { it.id to it.string("nombre") }
        return db.collection("albergues")
            .whereEqualTo("estadoVerificacion", "Verificado")
            .get().await().documents
            .filter { it.getBoolean("activo") != false }
            .map { document ->
                Shelter(
                    id = document.id,
                    nombre = document.string("nombreRefugio"),
                    descripcion = document.string("descripcion"),
                    direccion = document.string("direccion"),
                    telefono = document.string("telefonoContacto"),
                    horarios = document.string("horariosAtencion"),
                    departamentoId = document.string("departamentoId"),
                    municipioId = document.string("municipioId"),
                    logoUrl = document.string("logoUrl"),
                    latitud = document.value("latitud"),
                    longitud = document.value("longitud")
                ).let {
                    it.copy(
                        municipioNombre = municipios[it.municipioId]?.ifBlank { null } ?: it.municipioId,
                        departamentoNombre = departamentos[it.departamentoId]?.ifBlank { null } ?: it.departamentoId
                    )
                }
            }
            .sortedBy { it.nombre.lowercase() }
    }

    private fun lostPetAlertsQuery() =
        db.collection("alertas_perdidas").whereEqualTo("estadoAlerta", "Activa")

    suspend fun loadLostPetAlerts(): List<LostPetAlert> =
        lostPetAlertsQuery().get(Source.SERVER).await().documents.toLostPetAlerts()

    fun observeLostPetAlerts(
        onChanged: (List<LostPetAlert>?, Boolean) -> Unit
    ): ListenerRegistration =
        // Incluye el paso de caché a servidor aunque los documentos coincidan.
        lostPetAlertsQuery().addSnapshotListener(MetadataChanges.INCLUDE) { snapshot, error ->
            if (error != null || snapshot == null) {
                onChanged(null, false)
            } else {
                onChanged(snapshot.documents.toLostPetAlerts(), snapshot.metadata.isFromCache)
            }
        }

    private fun List<DocumentSnapshot>.toLostPetAlerts(): List<LostPetAlert> =
        filter { it.get("activo") != false }
            .map { document ->
                LostPetAlert(
                    id = document.id,
                    type = document.string("tipoAlerta"),
                    petName = document.string("nombreMascota").ifBlank { "una mascota" },
                    description = document.string("descripcion"),
                    area = document.string("zonaExtravio"),
                    incidentDate = document.string("fechaSuceso"),
                    contactPhone = document.string("telefonoContacto"),
                    photoUrl = document.string("fotoUrl"),
                    publishedAt = document.getTimestamp("fechaPublicacion"),
                    userId = document.string("userId")
                )
            }
            .sortedByDescending { it.publishedAt }

    suspend fun hasActiveAdoptionRequest(uid: String): Boolean {
        return db.collection("solicitudes_adopcion")
            .whereEqualTo("adoptanteUserId", uid)
            .get().await().documents
            .any { it.string("estado") in setOf("Pendiente", "Aprobada") }
    }

    suspend fun submitAdoptionRequest(
        profile: UserProfile,
        pet: Pet,
        tipoVivienda: String,
        tieneEspacioExterior: String,
        otrasMascotas: String,
        personasEnCasa: Int,
        experiencia: String,
        motivacion: String
    ) {
        check(!hasActiveAdoptionRequest(profile.uid)) {
            "Ya tienes una solicitud activa. Espera a que se cierre o cancélala antes de enviar otra."
        }
        check(pet.estadoAdopcion == "Disponible") { "Esta mascota ya no está recibiendo solicitudes." }

        val applicant = hashMapOf(
            "nombreCompleto" to profile.nombreCompleto,
            "telefono" to profile.telefono,
            "email" to profile.email,
            "departamentoId" to profile.departamentoId,
            "municipioId" to profile.municipioId,
            "tipoVivienda" to tipoVivienda,
            "tieneEspacioExterior" to tieneEspacioExterior,
            "otrasMascotas" to otrasMascotas,
            "personasEnCasa" to personasEnCasa,
            "experiencia" to experiencia,
            "motivacion" to motivacion.trim()
        )
        db.collection("solicitudes_adopcion").add(
            hashMapOf(
                "adoptanteUserId" to profile.uid,
                "mascotaId" to pet.id,
                "albergueId" to pet.albergueId,
                "datosSolicitante" to applicant,
                "estado" to "Pendiente",
                "observacionesAlbergue" to "",
                "fechaSolicitud" to FieldValue.serverTimestamp()
            )
        ).await()
    }

    suspend fun loadMyRequests(uid: String): List<AdoptionRequest> {
        val documents = db.collection("solicitudes_adopcion")
            .whereEqualTo("adoptanteUserId", uid)
            .get().await().documents
            .sortedByDescending { it.getTimestamp("fechaSolicitud")?.toDate()?.time ?: 0L }

        return documents.map { document ->
            val petId = document.string("mascotaId")
            val pet = if (petId.isBlank()) null else runCatching { loadPet(petId) }.getOrNull()
            AdoptionRequest(
                id = document.id,
                pet = pet,
                estado = document.string("estado"),
                observaciones = document.string("observacionesAlbergue"),
                fechaMillis = document.getTimestamp("fechaSolicitud")?.toDate()?.time ?: 0L
            )
        }
    }

    fun observeMyRequests(uid: String, onChanged: () -> Unit): ListenerRegistration =
        db.collection("solicitudes_adopcion")
            .whereEqualTo("adoptanteUserId", uid)
            .addSnapshotListener { _, error -> if (error == null) onChanged() }

    suspend fun cancelRequest(requestId: String) {
        db.collection("solicitudes_adopcion").document(requestId)
            .update("estado", "Cancelada").await()
    }

    private suspend fun loadPet(id: String): Pet? =
        db.collection("mascotas").document(id).get().await().toPet()

    private fun DocumentSnapshot.toUserProfile(): UserProfile {
        if (!exists()) error("No se encontró el perfil del usuario.")
        return UserProfile(
            uid = string("uid").ifBlank { id },
            nombreCompleto = string("nombreCompleto"),
            email = string("email"),
            telefono = string("telefono"),
            rol = string("rol"),
            estadoCuenta = string("estadoCuenta"),
            departamentoId = string("departamentoId"),
            municipioId = string("municipioId")
        )
    }

    private fun DocumentSnapshot.toPet(): Pet? {
        if (!exists() || getBoolean("activo") == false) return null
        val photos = (get("fotosUrls") as? List<*>)
            ?.mapNotNull { it?.toString()?.takeIf(String::isNotBlank) }
            .orEmpty()
        return Pet(
            id = id,
            nombre = string("nombre").ifBlank { "Mascota" },
            descripcion = string("descripcion"),
            especieId = string("especieId"),
            raza = string("raza"),
            edadAproximada = value("edadAproximada"),
            edadCategoria = string("edadCategoria"),
            tamano = string("tamano"),
            sexo = string("sexo"),
            fotosUrls = photos,
            departamentoId = string("departamentoId"),
            municipioId = string("municipioId"),
            albergueId = string("albergueId"),
            estadoAdopcion = string("estadoAdopcion")
        )
    }

    private fun DocumentSnapshot.string(field: String): String = getString(field).orEmpty()
    private fun DocumentSnapshot.value(field: String): String = get(field)?.toString().orEmpty()
}
