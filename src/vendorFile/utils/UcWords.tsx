export function UcWords(str:string) {
  if(str){
    return str
      .split(' ') // split the string into words
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // capitalize first letter
      .join(' '); // join words back into a string
  }
  return null;
  }
  
 export function ucfirst(str:string) {
  if(str){
    if (!str) return str; // handle empty string
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  return null;
  }