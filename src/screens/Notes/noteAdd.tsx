import { Alert, SafeAreaView, StyleSheet, View } from 'react-native';
import React from 'react';
import CustomInput from '../../../src/components/uı/customInput';
import CustomButton from '../../components/uı/customButton';
import { RouteType } from '../../navigation/types';
import { Formik } from 'formik';
import { NoteTypes } from '../../utils/constants';
import { NoteSchema } from '../../utils/schema';
import firestore from '@react-native-firebase/firestore';
import { Collections } from '../../utils/collections';

// 1️⃣ Form verileri için uygun tip tanımı
type NoteFormValues = {
  address: string;
  coordinate: {
    latitude: number;
    longitude: number;
  };
  title: string;
  description: string;
  type: string; 
};

type Props = RouteType<'noteAdd'>;

const NoteAdd: React.FC<Props> = ({ route }) => {
  const { adress } = route.params;
  const { coordinate } = route.params;

  // 2️⃣ Tip tanımı eklendi
  const addNewNote = async (values: NoteFormValues) => {
    try {
      await firestore()
        .collection(Collections.NOTES)
        .add(values)
        .then(() => {
          Alert.alert('İşlem Başarılı', 'Not başarılı şekilde eklendi', [
            {
              text: 'Kapat',
              onPress: () => console.log('Cancel Pressed'),
              style: 'cancel',
            },
            { text: 'Tamam', onPress: () => console.log('OK Pressed') },
          ]);
        });
    } catch (error) {
      Alert.alert('Eklem işlemi Başarısız');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Formik
        validationSchema={NoteSchema}
        initialValues={{
          address: adress,
          coordinate: coordinate,
          title: '',
          description: '',
          type: NoteTypes.Warning,
        }}
        onSubmit={(values) => addNewNote(values)} 
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
          <View>
            <CustomInput
              editable={false}
              multiline
              label="Adres"
              value={values.address}
            />

            <CustomInput
              placeholder="Başlık ekleyiniz.."
              label="Başlık"
              value={values.title}
              onChangeText={handleChange('title')}
              error={errors.title}
            />

            <CustomInput
              placeholder="Açıklama ekleyiniz.."
              label="Açıklama"
              value={values.description}
              onChangeText={handleChange('description')}
              onBlur={handleBlur('description')}
              error={errors.description}
            />

            <CustomInput
              placeholder="Tip ekleyiniz.."
              label="Tip"
              value={values.type}
            />

            <CustomButton title="Kaydet" onPress={handleSubmit} />
          </View>
        )}
      </Formik>
    </SafeAreaView>
  );
};

export default NoteAdd;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
  },
});
