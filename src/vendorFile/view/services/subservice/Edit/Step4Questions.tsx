import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import colors from '../../../../constants/colors';

const Step4FAQ = ({ data, onChange }:any) => {
  const [faqs, setFaqs] = useState(data || []);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  useEffect(() => {
    onChange(faqs);
  }, [faqs]);

  const addFaq = () => {
    if (question.trim() && answer.trim()) {
      setFaqs([...faqs, { question: question.trim(), answer: answer.trim() }]);
      setQuestion('');
      setAnswer('');
    }
  };

  const removeFaq = (index) => {
    const updated = faqs.filter((_, i) => i !== index);
    setFaqs(updated);
  };

  return (
    <View>
      <Text style={styles.label}>Question</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter question"
        value={question}
        onChangeText={setQuestion}
        placeholderTextColor={colors.darkGray}
      />

      <Text style={styles.label}>Answer</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter answer"
        value={answer}
        onChangeText={setAnswer}
        placeholderTextColor={colors.darkGray}
      />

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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
    color:colors.darkGray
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
    fontWeight: 'bold',
    color:colors.darkGray
  },
  answerText: {
    color: '#555',
  },
});
