// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, FlatList, Switch, Button, Text, TextInput } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import ToastManager, { Toast } from 'toastify-react-native'
import { Dialog } from 'react-native-simple-dialogs';

import TodoItem, { EMPTY_TODO } from "./items/Todo.js"
import PageWrapper from './items/PageWrapper.js';

export default function App() {

  const SEED_COUNT = 4;
  const SEED = [...Array(SEED_COUNT).keys()].map((item, index, array) => {
    const name = `Todo ${item}`

    return {
      id: Math.random().toString(16).substring(2),
      name: name,
      description: `Description ${name} `.repeat(index),
      done: (index % 3)
    }
  })

  const [todos, setTodos] = useState(SEED);
  const [newTodo, setNewTodo] = useState(EMPTY_TODO());
  const [toggling, setToggling] = useState(null)

  function add() {
    if ((newTodo.name?.trim() ?? '') == '') {
        Toast.error('Provide a Todo name', 'bottom')
    } else {
        newTodo.id = Math.random().toString(16).substring(2);
        newTodo.name = newTodo.name.trim()

        setTodos([newTodo, ...todos]);

        setNewTodo(EMPTY_TODO());
    }
  }

  function remove(id) {
    setTodos(todos.filter(t => t.id !== id));
    setToggling(null); // Fermer le Dialog après suppression
  }

  function toggle(id) {
    setTodos(
        todos.map( t => {
            if (t.id == id) {
                return {
                    ...t,
                    done : !t.done
                }
            }
            return t;
        })
    )
  }

  function list() {
    if (todos.length == 0) {
        return (
            <View style={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 48, color: 'gray' }}>No todos...</Text>
            </View>
        )
    } else {
      return (
          <FlatList                   // <ScrollView style={{ flexGrow: 1 }}>
            data={todos}              //   todos.map((todo, index, array) => {
            keyExtractor={(todo) => todo.id}
            extraData={todos}         // permet de re-render quand todos change
            renderItem={({ item, index }) => (        //     return (
              <TodoItem               //       <TodoItem
                todo={item}           //         key={todo.id}
                toggle={toggle}
                isLast={index + 1 === todos.length}     //...
                setToggling={setToggling}               //...
              />
            )}
            ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            contentContainerStyle={{ paddingVertical: 16 }}
          />                          // </ScrollView>
      )
    }
  }

  return (
    <>
        <StatusBar style="auto" />
        <ToastManager />

        <SafeAreaProvider>
            <PageWrapper title="Todoer Starter" footer="© 2025 Todo App">
              <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                <TextInput
                  style={[styles.input, { height: 48, flexGrow: 1 }]}
                  placeholder='New task'
                  value={ newTodo.name ?? ''}
                  onChangeText={ (text) => setNewTodo({...newTodo, name: text}) }
                />
                <Switch
                  value={ newTodo.done }
                  onValueChange={ checked => setNewTodo({...newTodo, done: checked}) }
                />
              </View>

              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder='Optional description'
                multiline={ true }
                value={newTodo.description}
                onChangeText={text => setNewTodo({...newTodo, description: text})}
              />

              <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                <Button
                  title='Add'
                  color='green'
                  onPress={ add }
                />
              </View>

              { list() }
            </PageWrapper>

            <Dialog
              title={ toggling?.name }
              visible={ !!toggling }
              onTouchOutside={ () => setToggling(null) }
              animationType="fade"
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 32 }}>
                <Button title="Cancel" color="gray" onPress={ () => setToggling(null) } />
                <Button
                  title={ toggling?.done ? 'Incomplete' : 'Completed' }
                  onPress={ () => {
                    setToggling(null);
                    toggle(toggling?.id);
                  }}
                />
                <Button 
                  title="Delete" 
                  color="red" 
                  onPress={ () => {
                    remove(toggling?.id);
                  }} 
                />
              </View>
            </Dialog>

        </SafeAreaProvider>
    </>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'lightgray',
    padding: 8,
  },
});