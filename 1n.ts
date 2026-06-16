function encontrarNumeroFaltante(arr: number[]): number {
    const N = arr.length + 1;
    const sumaEsperada = (N * (N + 1)) / 2;
    const sumaReal = arr.reduce((acc, num) => acc + num, 0);
    return sumaEsperada - sumaReal;
}

console.log(encontrarNumeroFaltante([1,2,4,5]));