package com.redhuella.android

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalContext
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import com.google.firebase.Timestamp
import com.google.firebase.firestore.FirebaseFirestoreException
import com.redhuella.android.data.FirebaseRepository
import com.redhuella.android.data.LostPetAlert
import java.util.concurrent.TimeUnit

private const val ALERT_PREFERENCES = "lost_pet_alerts"
private const val PERMISSION_EXPLAINED = "permission_explained"

internal object AlertNotifications {
    const val OPEN_ALERTS = "com.redhuella.android.OPEN_ALERTS"
    // Canal con importancia alta: una mascota perdida es urgente y el aviso
    // tiene que verse aunque se esté usando otra aplicación.
    private const val CHANNEL_ID = "alertas_mascotas"
    private const val LAST_SECONDS = "last_seconds"
    private const val LAST_NANOS = "last_nanos"

    fun createChannel(context: Context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Mascotas perdidas",
                NotificationManager.IMPORTANCE_HIGH
            ).apply { description = "Avisos de mascotas perdidas y encontradas" }
            context.getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
        }
    }

    fun schedule(context: Context) {
        val request = PeriodicWorkRequestBuilder<LostPetAlertsWorker>(15, TimeUnit.MINUTES)
            .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())
            .build()
        WorkManager.getInstance(context).enqueueUniquePeriodicWork(
            "lost_pet_alerts",
            ExistingPeriodicWorkPolicy.KEEP,
            request
        )
    }

    // El trabajo y el listener comparten la referencia para evitar avisos duplicados.
    @Synchronized
    fun process(context: Context, alerts: List<LostPetAlert>) {
        val preferences = context.getSharedPreferences(ALERT_PREFERENCES, Context.MODE_PRIVATE)
        val latest = alerts.mapNotNull { it.publishedAt }.maxOrNull() ?: Timestamp(0, 0)
        if (preferences.contains(LAST_SECONDS)) {
            val previous = Timestamp(preferences.getLong(LAST_SECONDS, 0), preferences.getInt(LAST_NANOS, 0))
            if (latest <= previous) return
            alerts.filter { it.publishedAt?.let { date -> date > previous } == true }
                .forEach { notify(context, it) }
        }
        // La primera lectura confirmada por el servidor solo fija la referencia.
        preferences.edit().putLong(LAST_SECONDS, latest.seconds)
            .putInt(LAST_NANOS, latest.nanoseconds).apply()
    }

    private fun notify(context: Context, alert: LostPetAlert) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) !=
            PackageManager.PERMISSION_GRANTED
        ) return

        val intent = Intent(context, MainActivity::class.java)
            .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP)
            .putExtra(OPEN_ALERTS, true)
        val pendingIntent = PendingIntent.getActivity(
            context, 0, intent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val notification = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle(alert.title)
            .setContentText(alert.area.ifBlank { "Zona sin especificar" })
            .setContentIntent(pendingIntent)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .build()
        context.getSystemService(NotificationManager::class.java).notify(alert.id, 0, notification)
    }
}

class LostPetAlertsWorker(context: Context, parameters: WorkerParameters) :
    CoroutineWorker(context, parameters) {
    override suspend fun doWork(): Result {
        return try {
            val alerts = FirebaseRepository.loadLostPetAlerts()
            AlertNotifications.process(applicationContext, alerts)
            Result.success()
        } catch (_: FirebaseFirestoreException) {
            Result.retry()
        }
    }
}

@Composable
internal fun AlertPermissionPrompt() {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return
    val context = LocalContext.current
    val preferences = remember(context) {
        context.getSharedPreferences(ALERT_PREFERENCES, Context.MODE_PRIVATE)
    }
    var showPrompt by remember {
        mutableStateOf(
            !preferences.getBoolean(PERMISSION_EXPLAINED, false) &&
                ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) !=
                PackageManager.PERMISSION_GRANTED
        )
    }
    val requestPermission = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) {}
    if (showPrompt) {
        val dismiss = {
            preferences.edit().putBoolean(PERMISSION_EXPLAINED, true).apply()
            showPrompt = false
        }
        AlertDialog(
            onDismissRequest = dismiss,
            title = { Text("Avisos de mascotas perdidas") },
            text = { Text("Activa las notificaciones para recibir avisos de mascotas perdidas o encontradas, incluso cuando no estés usando la app.") },
            confirmButton = {
                TextButton(onClick = {
                    dismiss()
                    requestPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
                }) { Text("Continuar") }
            },
            dismissButton = { TextButton(onClick = dismiss) { Text("Ahora no") } }
        )
    }
}
