const reOrder = {
    obj: {
        //  e.g if array is --> [ 7, 7, 7, 9, 9, 8]

        // '7': 3,
        // '8': 1,
        // '9': 2,
    },

    prepareObj: (arr) => {
        for(let item of arr) {
            if(reOrder.obj[`${item}`] === undefined) {
                reOrder.obj[`${item}`] = 1;
            }
            else {
                reOrder.obj[`${item}`] = reOrder.obj[`${item}`] + 1;
            }
        }
    },

    orderRepeat: (arr) => {
        reOrder.prepareObj(arr);
        const repeatArray = [];
        for(let item in reOrder.obj) {
            repeatArray.push(reOrder.obj[item]);
               
        }
        repeatArray.sort();
        repeatArray.reverse();
        return repeatArray;
    },

    orderItemAndRepeat: (arr) => {
        const repeatArray = reOrder.orderRepeat(arr);
        const itemAndRepeat = [];

        for(let repeat of repeatArray) {
            for(let item in reOrder.obj) {
                if(reOrder.obj[item] === repeat) {
                    itemAndRepeat.push({
                        item: item,
                        repeat: repeat
                    })
                    delete reOrder.obj[item]
                }
            }
        }

        return itemAndRepeat;
    },

    returnResult: (arr) => {
        const itemAndRepeat = reOrder.orderItemAndRepeat(arr);
        const result = [];
        for(let i of itemAndRepeat) {
            for(let j = 0; j < i.repeat; j++) {
                result.push(i.item)
            }
        }
        return result;
    }

}

const array = [
    8,8,
    7,7,7,
    9,9,
    6,
    3,3,3,3,3
]

reOrder.returnResult(array);