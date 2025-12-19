// import { useEffect, useState } from 'react';
// import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import TextField from '../../../components/TextField';
// import colors from '../../../constants/colors';

// const Step4FAQ = ({ data, onChange }) => {
//   const [faqs, setFaqs] = useState(data || []);
//   const [question, setQuestion] = useState('');
//   const [answer, setAnswer] = useState('');

//   useEffect(() => {
//     onChange(faqs);
//   }, [faqs]);

//   const addFaq = () => {
//     if (question.trim() && answer.trim()) {
//       setFaqs([...faqs, { question: question.trim(), answer: answer.trim() }]);
//       setQuestion('');
//       setAnswer('');
//     }
//   };

//   const removeFaq = (index) => {
//     const updated = faqs.filter((_, i) => i !== index);
//     setFaqs(updated);
//   };

//   return (
//     <View>
//       <Text style={styles.label}>Question</Text>
//        <TextField
//        label='Question'
//        value={question}
//        onChangeText={setQuestion}
//        placeholder="Enter question"
//        iconName="inbox" // or appropriate icon
//        iconType="material"
//      />

//       <Text style={styles.label}>Answer</Text>
//       <TextField
//        label='Answer'
//        value={answer}
//        onChangeText={setAnswer}
//        placeholder="Enter answer"
//        iconName="inbox" // or appropriate icon
//        iconType="material"
//      />
//        <View style={{marginBottom:17}} />
//       <Button title="Add FAQ"  onPress={addFaq} />

//       <FlatList
//         data={faqs}
//         keyExtractor={(_, idx) => idx.toString()}
//         renderItem={({ item, index }) => (
//           <View style={styles.faqRow}>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.questionText}>Q: {item.question}</Text>
//               <Text style={styles.answerText}>A: {item.answer}</Text>
//             </View>
//             <TouchableOpacity onPress={() => removeFaq(index)}>
//               <Icon name="x" size={20} color="red" />
//             </TouchableOpacity>
//           </View>
//         )}
//       />
//     </View>
//   );
// };

// export default Step4FAQ;

// const styles = StyleSheet.create({
//   label: {
//     marginTop: 10,
//     fontWeight: 'bold',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 10,
//     borderRadius: 8,
//     marginVertical: 5,
//   },
//   faqRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     paddingVertical: 8,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   questionText: {
//     color:colors.dark,
//     fontWeight: 'bold',
//   },
//   answerText: {
//     color: '#555',
//   },
// });

import React, { useEffect, useRef, useState } from 'react';
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import TextField from '../../../components/TextField';
import colors from '../../../constants/colors';

const Step4FAQ = ({ data, onChange }) => {
  const [faqs, setFaqs] = useState(data || []);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return; // prevent overwriting questions on mount
    }
    onChange(faqs);
  }, [faqs]);

  const addFaq = () => {
    if (question.trim() && answer.trim()) {
      setFaqs([...faqs, { question: question.trim(), answer: answer.trim() }]);
      setQuestion('');
      setAnswer('');
    }
  };

  const removeFaq = index => {
    const updated = faqs.filter((_, i) => i !== index);
    setFaqs(updated);
  };

  return (
    <View>
      <Text style={styles.label}>Question</Text>
      <TextField
        label="Question"
        value={question}
        onChangeText={setQuestion}
        placeholder="Enter question"
        iconName="inbox"
        iconType="material"
      />

      <Text style={styles.label}>Answer</Text>
      <TextField
        label="Answer"
        value={answer}
        onChangeText={setAnswer}
        placeholder="Enter answer"
        iconName="inbox"
        iconType="material"
      />

      <View style={{ marginBottom: 17 }} />
      <Button title="Add FAQ" onPress={addFaq} />

      <FlatList
        data={faqs}
        keyExtractor={(_, idx) => idx.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.faqRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.questionText}>Q: {item.question}</Text>
              <Text style={styles.answerText}>A: {item.answer}</Text>
            </View>
            <TouchableOpacity onPress={() => removeFaq(index)}>
              <Icon name="x" size={20} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default Step4FAQ;

const styles = StyleSheet.create({
  label: {
    marginTop: 10,
    fontWeight: 'bold',
  },
  faqRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  questionText: {
    color: colors.dark,
    fontWeight: 'bold',
  },
  answerText: {
    color: '#555',
  },
});
