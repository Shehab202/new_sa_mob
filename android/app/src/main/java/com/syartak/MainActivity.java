package com.syartak;

import com.facebook.react.modules.i18nmanager.I18nUtil;
import com.reactnativenavigation.NavigationActivity;
import org.devio.rn.splashscreen.SplashScreen;
import androidx.annotation.Nullable;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import com.facebook.react.ReactActivity;

public class MainActivity extends NavigationActivity {

 @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
     SplashScreen.show(this);
     super.onCreate(savedInstanceState);
     // ATTENTION: This was auto-generated to handle app links.
     Intent appLinkIntent = getIntent();
     String appLinkAction = appLinkIntent.getAction();
     Uri appLinkData = appLinkIntent.getData();
 }

}