

import * as Yup from 'yup';

 
 const NoteSchema = Yup.object().shape({
   title: Yup.string()
     .min(2, 'Çok Kısa')
     .max(100, 'Çok Uzun')
     .required('Zorunlu Alan'),
   description: Yup.string()
     .min(2, 'Çok Kısa')
     .max(50, 'Çok Uzun')
     .required('Zorunlu Alan'),
 
 });

 export{NoteSchema}