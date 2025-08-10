function printMessage(message) {
    console.log(message);
    document.getElementById("log").innerHTML += message + "\n";
}
printMessage("🧟‍♂️ A Runner appears with 50 health!");
let zombieHealth = 50;
let playerHealth = 100;
let pistolAmmo = 3;
let weapon = "pistol";
printMessage("🔫 Player selected weapon: " + weapon.toUpperCase());
printMessage("👊 Player attacks with pistol");
zombieHealth -= 20;
pistolAmmo--;
printMessage("🩸 Zombie health is now " + zombieHealth);
printMessage("🔋 pistol ammo left: " + pistolAmmo);
playerHealth -= 15;
printMessage("💥 Zombie attacks back! Player health is now " + playerHealth);
printMessage("\n===== FINAL STATUS =====");
printMessage("🧍 Player: Survivor");
printMessage("❤️ Health: " + playerHealth);
printMessage("🔫 Weapon: " + weapon);
printMessage("🧟 Zombie: Runner");
printMessage("💀 Zombie Health: " + zombieHealth);