let employees = [
    { name: "Barratt" , hourlyRate: 20 , hoursWorked: 38 },
    { name: "Leah" , hourlyRate: 22 , hoursWorked: 45 },
    { name: "Bronson" , hourlyRate: 18 , hoursWorked: 50 }
];

//Base pay up to 40 hours

function calculateBasePay(rate, hours) {
    if (hours > 40) {
        return 40 * rate;}
        else {
            return hours * rate;
        }
    }

//Overtime pay

    function calculateOvertimePay(rate, hours) {
        if (hours > 40) {
            let overtimeHours = hours - 40;
            return overtimeHours * rate * 1.5; }
            else {
                return 0;
            }

        }

        //Tax calc
    function calculateTaxes(grossPay) {
        return grossPay * 0.15;
    }

    //Proccessing the payroll

    function processPayroll(employee) {
        let basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
        let overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);

        let grossPay = basePay + overtimePay;
        let taxes = calculateTaxes(grossPay);
        let netPay = grossPay - taxes;
        return {
            name: employee.name,
            basePay: basePay,
            overtimePay: overtimePay,
            grossPay: grossPay,
            netPay: netPay,
        };
    }

//Run payroll
    for (const employee of employees) {
        let payrollReport = processPayroll(employee);
        console.log(payrollReport);
    }