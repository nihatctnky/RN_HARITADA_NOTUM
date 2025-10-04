import { Dimensions } from "react-native";


  

  const screenWidht=Dimensions.get("window").width
  const screenHeight=Dimensions.get("window").height



  const MapTypes = {
    STANDARD: 'standard',
    SATELLITE: 'satellite',
    HYBRID: 'hybrid',
    TERRAIN: 'terrain',
    NONE: 'none',
    MUTEDSTANDARD: 'mutedStandard',
    SATELLITE_FLYOVER: 'satelliteFlyover',
    HYBRID_FLYOVER: 'hybridFlyover',
  } 


  const NoteTypes= {
    Note:"Note",
    Discount:"Discount",
    Warning:"Warning",
    accident:"Accident"
  } 




  export {screenWidht,screenHeight,MapTypes,NoteTypes}