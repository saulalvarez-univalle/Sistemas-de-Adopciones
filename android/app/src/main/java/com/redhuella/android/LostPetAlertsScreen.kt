package com.redhuella.android

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.redhuella.android.data.LostPetAlert
import com.redhuella.android.ui.HuellaBlue

@Composable
internal fun LostPetAlertsScreen(
    modifier: Modifier,
    alerts: List<LostPetAlert>?,
    failed: Boolean,
    onRetry: () -> Unit
) {
    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text(
                "Mascotas perdidas",
                style = MaterialTheme.typography.headlineMedium,
                color = HuellaBlue,
                fontWeight = FontWeight.Bold
            )
        }
        when {
            failed -> item { ErrorPanel("No pudimos actualizar las alertas.", onRetry) }
            alerts == null -> item { LoadingPanel("Cargando alertas…") }
            alerts.isEmpty() -> item { EmptyPanel("No hay alertas activas por ahora.") }
        }
        items(alerts.orEmpty(), key = { it.id }) { alert -> LostPetAlertCard(alert) }
    }
}

private val incidentDatePattern = Regex("""(\d{4})-(\d{2})-(\d{2})""")

@Composable
private fun LostPetAlertCard(alert: LostPetAlert) {
    val context = LocalContext.current
    val date = incidentDatePattern.matchEntire(alert.incidentDate)?.destructured
    Card(modifier = Modifier.fillMaxWidth()) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            if (alert.photoUrl.isNotBlank()) {
                RemotePhoto(
                    url = alert.photoUrl,
                    modifier = Modifier.fillMaxWidth().height(180.dp).clip(RoundedCornerShape(16.dp)),
                    contentDescription = "Foto de ${alert.petName}"
                )
            }
            Text(alert.title, style = MaterialTheme.typography.titleLarge, color = HuellaBlue)
            if (alert.area.isNotBlank()) Text("Zona: ${alert.area}")
            if (date != null) {
                val (year, month, day) = date
                Text("Fecha del suceso: $day/$month/$year")
            }
            if (alert.description.isNotBlank()) Text(alert.description)
            if (alert.contactPhone.isNotBlank()) {
                OutlinedButton(onClick = { openPhoneDialer(context, alert.contactPhone) }) {
                    Text("Llamar al contacto")
                }
            }
        }
    }
}
