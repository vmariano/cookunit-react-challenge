

export const calculatePoints = (pasword) => {
    let points = 0;
    if (pasword.length >= 8) {
        points +=1;
    }
    if (pasword.match(/[A-Z]/)) {
        points += 1;
    }
    if (pasword.match(/[a-z]/)) {
        points += 1;
    }
   if (pasword.match(/[0-9]/)) {
        points += 1;
    }
   if (pasword.match(/[!_#%&]/)) {
        points += 1;
    }
    return points;
}



const passwordCheck = (password) => {
    const points = calculatePoints(password);
    if (points === 5) {
        return 'strong';
    } else if (points <= 4 && points >= 3) {
        return 'medium';
    } else {
        return 'weak';
    }
}

export default passwordCheck;
