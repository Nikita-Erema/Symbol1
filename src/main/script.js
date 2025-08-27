const char = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 1,
  attack: 40,
  defence: 10
}
export class Team {
    constructor() {
        this.ourTeam = [{name: 'Лучник',type: 'Bowman',health: 50,level: 1,attack: 40,defence: 10},
            {name: 'мечник',type: 'swordman',health: 50,level: 1,attack: 40,defence: 10},
            {name: 'маг',type: 'mage',health: 50,level: 1,attack: 40,defence: 10}
        ]
    }
    [Symbol.iterator] = function() {
        let index = 0;
        const team = Array.from(this.ourTeam)
        return {
            next() {
                if(index < team.length) {
                    return { done: false, value: team[index++]}
                } else {
                    return { done: true}
                }
            }
        }
    }    
}