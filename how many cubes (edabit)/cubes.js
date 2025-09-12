function pileCubes(number) {
    const cubeList = [];
    let cubesSize = 0;

    for(let i = 1; i < number; i++) {
        cubesSize = i**3
        if(cubesSize > number) {
            break;
        }
        else {
            cubeList.push(cubesSize);
        }
    }
    
    cubesSize = 0;
    
    for(let i of cubeList) {
        cubesSize = cubesSize + i;
        if(cubesSize === number) {
            return cubeList.indexOf(i) + 1;
        }
    }

    if(cubesSize !== number) {
        return null;
    }
}

const test = pileCubes(21494785321);
console.log(test);

// Test.assertEquals(pileCubes(4183059834009), 2022)
// Test.assertEquals(pileCubes(24723578342962), null)
// Test.assertEquals(pileCubes(135440716410000), 4824)
// Test.assertEquals(pileCubes(40539911473216), 3568)
// Test.assertEquals(pileCubes(26825883955641), 3218)
// Test.assertEquals(pileCubes(41364076483082), null)
// Test.assertEquals(pileCubes(9541025211025), 2485)
// Test.assertEquals(pileCubes(112668204662785), null)
// Test.assertEquals(pileCubes(79172108332642), null)
// Test.assertEquals(pileCubes(1788719004901), null)
// Test.assertEquals(pileCubes(131443152397956), 4788)
// Test.assertEquals(pileCubes(1801879360282), null)
// Test.assertEquals(pileCubes(18262169777476), 2923)
// Test.assertEquals(pileCubes(11988186060816), 2631)
// Test.assertEquals(pileCubes(826691919076), 1348)
// Test.assertEquals(pileCubes(36099801072722), null)
// Test.assertEquals(pileCubes(171814395026), null)
// Test.assertEquals(pileCubes(637148782657), null)
// Test.assertEquals(pileCubes(6759306226), null)
// Test.assertEquals(pileCubes(33506766981009), 3402)
// Test.assertEquals(pileCubes(108806345136785), null)
// Test.assertEquals(pileCubes(14601798712901), null)
// Test.assertEquals(pileCubes(56454575667876), 3876)
// Test.assertEquals(pileCubes(603544088161), 1246)
// Test.assertEquals(pileCubes(21494785321), 541)
// Test.assertEquals(pileCubes(4), null)
// Test.assertEquals(pileCubes(16), null)
// Test.assertEquals(pileCubes(1025292944081385001), 45001)
// Test.assertEquals(pileCubes(10252519345963644753025), 450010)
// Test.assertEquals(pileCubes(102525193459636447530260), null)