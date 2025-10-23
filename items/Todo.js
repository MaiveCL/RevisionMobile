import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, TouchableHighlight, ScrollView, Switch, Button, Text, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ToastManager, { Toast } from 'toastify-react-native'
import { Dialog } from 'react-native-simple-dialogs';
import { Ionicons } from '@expo/vector-icons';

export const EMPTY_TODO = () => { return {
    name: "",
    done: false,
    description: ""
    }
}

export default function TodoItem({ todo, isLast, setToggling }) {
  return (
    <TouchableHighlight onPress={ () => setToggling(todo) }>
        <View
          style={{
            flexDirection: 'row',
            gap: 8,
            paddingVertical: 16,
            paddingHorizontal: 8,
            backgroundColor: 'white', /* requis pour highlight */
            borderBottomWidth: isLast ? 0 : 1,
            borderBottomColor: 'lightgray'
          }}
        >
            <Ionicons name="checkmark-circle" size={22} color={  todo.done ? 'green' : 'lightgray' } />

            <View style={{ flex: 1, flexDirection: 'column' }}>
                <Text style={[styles.text, { fontWeight: 'bold' }]}>{ todo.name }</Text>
                {
                  !!todo.description &&
                    <Text style={ styles.text }>{ todo.description }</Text>
                }
            </View>
        </View>
    </TouchableHighlight>
  )
}
const styles = StyleSheet.create({
  text: {
    fontSize: 18,
  },
});