function clasificarTriangulo(a, b, c) {
  // valida numeros enteros
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)) {
    throw new Error('Los lados deben ser números enteros');
  }

  //  valida que tiene 3 lados
  if (arguments.length !== 3) {
    throw new Error('Se requieren exactamente tres parámetros');
  }

  // valida numeros invalidos
  if (a <= 0 || b <= 0 || c <= 0) {
    throw new Error('Las longitudes de los lados deben ser mayores que cero');
  }

  // valida triangulos validos
  if (a >= b + c || b >= a + c || c >= a + b) {
    throw new Error('Los lados no forman un triángulo válido');
  }
  
 

  // finalmente clasifica
  if (a === b && b === c) {
    return 'Equilátero';
  }

  if (a === b || b === c || a === c) {
    return 'Isósceles';
  }

  return 'Escaleno';
}

module.exports = { clasificarTriangulo };