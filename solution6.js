// Q1. Find the Smaller Angle

function Minimal_Angle(h, m) {
    let hourAngle = (30 * h) + (0.5 * m);
    let minuteAngle = 6 * m;

    let angle = Math.abs(hourAngle - minuteAngle);

    if (angle > 180) {
        angle = 360 - angle;
    }

    return angle;
}
console.log(Minimal_Angle(3, 0));

// Q2. Check whether the year is Leap year or not

function Check_Leap(N) {
    if (N % 400 === 0) {
        return "Leap Year";
    } else if (N % 100 === 0) {
        return "Non Leap Year";
    } else if (N % 4 === 0) {
        return "Leap Year";
    } else {
        return "Non Leap Year";
    }
}
console.log(Check_Leap(2024));


// Q3. Perfect Number Check

function Perfect_Check(N) {
    let sum = 0;

    for (let i = 1; i < N; i++) {
        if (N % i === 0) {
            sum += i;
        }
    }

    if (sum === N) {
        return "YES";
    } else {
        return "NO";
    }
}
console.log(Perfect_Check(6));

// Q4. Reverse a Number

function Reverse_Number(N) {
    let reverse = 0;

    while (N > 0) {
        let digit = N % 10;
        reverse = reverse * 10 + digit;
        N = Math.floor(N / 10);
    }

    return reverse;
}
console.log(Reverse_Number(12345));

// Q5. Substring Check.

function Substring_Check(S1, S2) {
    if (S2.includes(S1)) {
        return "YES";
    } else {
        return "NO";
    }
    }
    console.log(Substring_Check("Prep", "PrepBytes"));
