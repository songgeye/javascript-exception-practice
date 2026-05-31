function checkDivisibleByFive(num) {
    if (num % 5 === 0) {
        return true;
    }else {
        throw new Error('数値は5で割り切れません');
    }
}

try {
    console.log(checkDivisibleByFive(10)); // true
    console.log(checkDivisibleByFive(12)); // 例外が発生
}catch (e) {
    console.error(e.message); // 例外のメッセージを表示
}