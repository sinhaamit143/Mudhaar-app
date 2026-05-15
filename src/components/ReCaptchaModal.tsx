import React, { useRef } from 'react';
import { Modal, StyleSheet, View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';

interface ReCaptchaModalProps {
  visible: boolean;
  siteKey: string;
  baseUrl: string;
  onVerify: (token: string) => void;
  onClose: () => void;
}

const ReCaptchaModal: React.FC<ReCaptchaModalProps> = ({
  visible,
  siteKey,
  baseUrl,
  onVerify,
  onClose,
}) => {
  const webViewRef = useRef<WebView>(null);

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://www.google.com/recaptcha/api.js" async defer></script>
        <style>
          body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background-color: rgba(0,0,0,0.05);
          }
          #recaptcha-container {
            transform: scale(1.1);
          }
        </style>
      </head>
      <body>
        <div id="recaptcha-container">
          <div class="g-recaptcha" 
               data-sitekey="${siteKey}" 
               data-callback="onSuccess" 
               data-expired-callback="onExpired" 
               data-error-callback="onError">
          </div>
        </div>
        <script>
          function onSuccess(token) {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'onVerify', token: token }));
          }
          function onExpired() {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'onExpired' }));
          }
          function onError() {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'onError' }));
          }
        </script>
      </body>
    </html>
  `;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Security Verification</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>Cancel</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.webViewContainer}>
            <WebView
              ref={webViewRef}
              originWhitelist={['*']}
              source={{ html, baseUrl }}
              onMessage={(event) => {
                try {
                  const data = JSON.parse(event.nativeEvent.data);
                  if (data.type === 'onVerify') {
                    onVerify(data.token);
                  }
                } catch (e) {
                  console.error('Error parsing reCAPTCHA message:', e);
                }
              }}
              javaScriptEnabled
              automaticallyAdjustContentInsets={false}
              scalesPageToFit={false}
              startInLoadingState
              renderLoading={() => (
                <View style={styles.loading}>
                  <ActivityIndicator size="large" color="#007AFF" />
                </View>
              )}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  content: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    height: 450,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  closeButton: {
    padding: 5,
  },
  closeText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '500',
  },
  webViewContainer: {
    flex: 1,
  },
  loading: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});

export default ReCaptchaModal;
