package com.redhuella.android

import android.app.Application
import com.google.firebase.FirebaseApp
import com.google.firebase.FirebaseOptions

class RedHuellaApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        if (FirebaseApp.getApps(this).isEmpty()) {
            val options = FirebaseOptions.Builder()
                .setApiKey("AIzaSyCOsu67-4BO7HbRh2rjeSLUgbiafP6ChYI")
                .setApplicationId("1:401599702322:web:14f3fa61c5ff03a479e32b")
                .setProjectId("sistema-de-adopciones-e8cf4")
                .setGcmSenderId("401599702322")
                .setStorageBucket("sistema-de-adopciones-e8cf4.firebasestorage.app")
                .build()
            FirebaseApp.initializeApp(this, options)
        }
        AlertNotifications.createChannel(this)
    }
}
