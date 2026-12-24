// Import the readline module
const readline = require("readline");

// create an Interface for keyboard input and screen output

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
// Welcome message
console.log("Welcome to CityDrive car Rental");

function askForPayment(totalCost) {
  if (!Number.isFinite(totalCost) || totalCost < 0) {
    console.log("Invalid rental total. Please check your rental details.");
    rl.close();
    return;
  }

  rl.question("Input your payment amount: $", (payment) => {
    const amount = payment.trim();
    const paymentCents = Math.round(Number(amount) * 100);
    const totalCents = Math.round(totalCost * 100);

    if (!/^\d+(\.\d{1,2})?$/.test(amount) || !Number.isSafeInteger(paymentCents)) {
      console.log("Please enter a valid amount, for example 100 or 100.50.");
      return askForPayment(totalCost);
    }

    if (paymentCents < totalCents) {
      console.log("Payment is not enough. Please re-enter the full payment amount.");
      return askForPayment(totalCost);
    }

    const changeAmount = (paymentCents - totalCents) / 100;
    console.log(`Thank you for your payment. Your change is: $${changeAmount.toFixed(2)}`);
    rl.close();
  });
}

rl.question("the number of smallcars you want to rent:", (smallCar) => {
  rl.question("the number of sedan you want to rent:", (sedanCar) => {
    rl.question("the number of SUV you want to rent:", (SUVcar)=>{
      rl.question("the number of luxury cars you want to rent:", (luxuryCar)=>{
        rl.question("the number of van you want to rent:", (vanCar)=>{
          rl.question("the number of days you want to rent the cars:", (days)=>{     
            const A = Number(smallCar);
            const B = Number(sedanCar);
            const C = Number(SUVcar);
            const D = Number(luxuryCar);
            const E = Number(vanCar);
            const F = Number(days);
            rl.question("Do you want GPS Navigation? (1 for Yes, 0 for No):", (gps)=>{
              rl.question("Do you want Child Seat? (1 for Yes, 0 for No):", (childSeat)=>{
                rl.question("Do you want Insurance? (1 for Yes, 0 for No):", (insurance)=>{
                  const gpsCost = Number(gps) * 10;
                  const childSeatCost = Number(childSeat) * 8;
                  const insuranceCost = Number(insurance) * 15;
                  const vehicletotal = (A * 30 + B * 40 + C * 60 + D * 100 + E * 80) * F + gpsCost + childSeatCost + insuranceCost;
                  let discount = 0;
                  if (vehicletotal >= 300) {
                    discount = 30;
                  }
                  const totalCost = vehicletotal - discount;
                  console.log(`The number of small cars rented: ${A}`);
                  console.log(`The number of sedans rented: ${B}`);
                  console.log(`The number of SUVs rented: ${C}`);
                  console.log(`The number of luxury cars rented: ${D}`);
                  console.log(`The number of vans rented: ${E}`);
                  console.log(`The number of rental days: ${F}`);
                  console.log(`GPS Navigation: ${gps}`);
                  console.log(`Child Seat: ${childSeat}`);
                  console.log(`Insurance: ${insurance}`);
                  console.log(`Total cost: $${vehicletotal}`);
                  console.log(`Discount applied: $${discount}`);
                  console.log(`The total cost of renting the cars is: $${totalCost}`);
                  askForPayment(totalCost);
                });
              });
            });
          });
        });
      });
    });
  });
});
