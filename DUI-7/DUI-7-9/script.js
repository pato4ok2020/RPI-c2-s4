function Bomb(time) {
    this.timer = time;
    this.tick = () => {
        console.log(this.timer--);
        if (this.timer <= 0) {
            setTimeout(() => {console.log("БУМ!")}, 1000);
        } else {
            setTimeout(this.tick, 1000);
        }
    };
    this.start = () => {
        setTimeout(this.tick, 1000);
    };
}

const bomb = new Bomb(10);
bomb.start();
