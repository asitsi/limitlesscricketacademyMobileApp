import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';



export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: 'https://www.limitlesscricketacademy.com/' }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        originWhitelist={['*']}
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true}
        style={styles.webview}
        // onMessage={handleMessage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: 'black', // optional
    paddingTop: 30
	},
	webview: {
		flex: 1,
		width: '100%',
		height: '100%',
	},
});
