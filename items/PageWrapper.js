import { SafeAreaView } from 'react-native-safe-area-context';
import { View, FlatList, Switch, Button, Text, TextInput } from 'react-native';

export default function PageWrapper({ title, children, footer }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1, padding: 16, gap: 16 }}>
        { title && (
          <Text style={{ fontSize: 28, fontWeight: 'bold', textAlign: 'center' }}>
            {title}
          </Text>
        )}

        {/* Contenu principal de la page */}
        <View style={{ flex: 1, gap: 8 }}>
          {children}
        </View>

        { footer && (
          <Text style={{ textAlign: 'center', color: 'gray', marginTop: 8 }}>
            {footer}
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}