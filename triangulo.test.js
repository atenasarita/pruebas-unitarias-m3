const { clasificarTriangulo } = require('./triangulo');


// clases validas 
describe('Clases de Equivalencia Válidas', () => {

  test('equilatero', () => {
    // arrange
    const a = 5, b = 5, c = 5;
    const expected = 'Equilátero';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  // 3 isoceles
  test('isocelesA', () => {
    // arrange
    const a = 5, b = 5, c = 3;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  test('isocelesB', () => {
    // arrange
    const a = 5, b = 3, c = 5;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  test('isocelesC', () => {
    // arrange
    const a = 3, b = 5, c = 5;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  test('escaleno', () => {
    // arrange
    const a = 3, b = 4, c = 5;
    const expected = 'Escaleno';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

});

// clases invalidas
describe('Clases de Equivalencia Inválidas', () => {

  // triangulos imposibles 
  test('hipotenusaMayorA', () => {
    // arrange
    const a = 10, b = 3, c = 3;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });

  test('hipotenusaMayorB', () => {
    // arrange
    const a = 3, b = 10, c = 3;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });

  test('hipotenusaMayorC', () => {
    // arrange
    const a = 3, b = 3, c = 10;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });


  // longitudes 0 
  test('longitudCeroA', () => {
    // arrange
    const a = 0, b = 5, c = 5;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('mayores que cero');
  });

  test('longitudCeroB', () => {
    // arrange
    const a = 5, b = 0, c = 5;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('mayores que cero');
  });

  test('longitudCeroC', () => {
    // arrange
    const a = 5, b = 5, c = 0;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('mayores que cero');
  });

  // longitudes negativas 
  test('negativoA', () => {
    // arrange
    const a = -3, b = 5, c = 5;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('mayores que cero');
  });

  test('negativoB', () => {
    // arrange
    const a = 5, b = -3, c = 5;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('mayores que cero');
  });

  test('negativoC', () => {
    // arrange
    const a = 5, b = 5, c = -3;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('mayores que cero');
  });

  // numeros NO enteros
  test('floatA', () => {
    // arrange
    const a = 3.5, b = 4, c = 5;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('números enteros');
  });

  test('floatB', () => {
    // arrange
    const a = 3, b = 4.5, c = 5;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('números enteros');
  });

  test('floatC', () => {
    // arrange
    const a = 3, b = 4, c = 5.5;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('números enteros');
  });

});

// boundary conditions

describe('Boundary Conditions', () => {

  // casi equilateros
  test('casiEquilateroA', () => {
    // arrange
    const a = 10, b = 10, c = 9;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  test('casiEquilateroB', () => {
    // arrange
    const a = 10, b = 10, c = 11;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  // casi isoceles
  test('casiIsoceles', () => {
    // arrange
    const a = 10, b = 11, c = 12;
    const expected = 'Escaleno';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  // triangulos pequeños
  test('equilateroPequeno', () => {
    // arrange
    const a = 1, b = 1, c = 1;
    const expected = 'Equilátero';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  test('escalenoPequeno', () => {
    // arrange
    const a = 1, b = 2, c = 2;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  // triangulo grande
  test('equilateroGrande', () => {
    // arrange
    const a = 1000000, b = 1000000, c = 1000000;
    const expected = 'Equilátero';
    // act
    const result = clasificarTriangulo(a, b, c);
    // aassert
    expect(result).toBe(expected);
  });

  test('escalenoGrande', () => {
    // arrange
    const a = 999998, b = 999999, c = 1000000;
    const expected = 'Escaleno';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  // combinaciones de lados muy largos
  test('largoA', () => {
    // arrange
    const a = 100, b = 60, c = 60;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  test('largoB', () => {
    // arrange
    const a = 60, b = 100, c = 60;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  test('largoC', () => {
    // arrange
    const a = 60, b = 60, c = 100;
    const expected = 'Isósceles';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  // triangulos imposibles (lado1 + lado2 == lado3)
  test('ladoIgualA', () => {
    // arrange
    const a = 10, b = 6, c = 4;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });

  test('ladoIgualB', () => {
    // arrange
    const a = 6, b = 10, c = 4;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });

  test('ladoIgualC', () => {
    // arrange
    const a = 6, b = 4, c = 10;
    // act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });

  // lado apenas menor que la suma
  test('ladoMenorA', () => {
    // arrange
    const a = 9, b = 6, c = 4;
    const expected = 'Escaleno';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  test('ladoMenorB', () => {
    // arrange
    const a = 6, b = 9, c = 4;
    const expected = 'Escaleno';
    // act
    const result = clasificarTriangulo(a, b, c);
    // sasert
    expect(result).toBe(expected);
  });

  test('ladoMenorC', () => {
    // arrange
    const a = 6, b = 4, c = 9;
    const expected = 'Escaleno';
    // act
    const result = clasificarTriangulo(a, b, c);
    // assert
    expect(result).toBe(expected);
  });

  // lado apenas mayor a la suma
  test('ladoMayorA', () => {
    // arrange
    const a = 11, b = 6, c = 4;
    //  act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });

  test('ladoMayorA', () => {
    // arrange
    const a = 6, b = 11, c = 4;
    //  act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });

  test('ladoMayorA', () => {
    // arrange
    const a = 6, b = 4, c = 11;
    //  act y assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('no forman un triángulo válido');
  });

});