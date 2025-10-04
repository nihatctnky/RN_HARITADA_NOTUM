import React from 'react';
import { NoteTypes } from '../../utils/constants';
import { Car, DiscountShape, Note1, Warning2 } from 'iconsax-react-native';


type NoteType = (typeof NoteTypes)[keyof typeof NoteTypes];

type Props = {
  type: NoteType;
};

const LocationIcon: React.FC<Props> = ({ type }) => {
  switch (type) {
    case NoteTypes.accident:
      return <Car size={24} color="#F47373" variant="Bold" />;
    case NoteTypes.Discount:
      return <DiscountShape size={24} color="#37D67A" variant="Bold" />;
    case NoteTypes.Warning:
      return <Warning2 size={24} color="#FF8a65" variant="Bold" />;
    case NoteTypes.Note:
      return <Note1 size={24} color="#2CCCE4" variant="Bold" />;
    default:
      return null;
  }
};

export default LocationIcon;
