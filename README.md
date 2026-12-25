# THANNI-BATTERY
Thanni means water in Tamil. Instead of storing solar energy in costly batteries, this idea runs water pumps when sunlight is available and stores the water in an overhead tank.

Thanni Battery screenshot

✨ Features
Simulates tank level over 24 hours
Compares normal pumping with solar-aware smart pumping
Estimates grid units, money and CO₂ saved
Lets you change pump, tank, water use, solar and tariff values
🧠 How the smart logic works
Below 30% tank level, the pump starts even without sun.
When solar power is good, the tank is filled up to 95%.
Without good sun, pumping stops once the tank reaches 40%.
🚀 Run it
Download or clone this repository.
Open index.html in a browser, or use Live Server in VS Code.
📌 Assumptions

This is a simulation, not measured data. It uses a fixed daily water use pattern, a simplified solar curve and a CO₂ factor of 0.71 kg per kWh.

🔭 Next steps
Weather forecast based scheduling
Real tank level sensor and pump controller
Testing with actual campus data
