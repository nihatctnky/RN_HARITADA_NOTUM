import { SafeAreaView, StyleSheet, View } from 'react-native';
import React from 'react';
import CustomInput from '../../../src/components/uı/customInput';
import CustomButton from '../../components/uı/customButton';
import { RouteType } from '../../navigation/types'; 

type Props = RouteType<'noteAdd'>;

const NoteAdd: React.FC<Props> = ({ route }) => {
  const { adress } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <CustomInput
        editable={false}
        multiline
        label="Adres"
        value={adress}
      />

      <CustomInput
        placeholder="Başlık ekleyiniz.."
        label="Başlık"
        value=""
      />

      <CustomInput
        placeholder="Açıklama ekleyiniz.."
        label="Açıklama"
        value=""
      />

      <CustomInput
        placeholder="Tip ekleyiniz.."
        label="Tip"
        value=""
      />

      <CustomButton title="Kaydet" />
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
