basic.forever(function () {
    if (input.temperature() > 20) {
        basic.pause(200)
        basic.showLeds(`
            . # . # .
            . . . . .
            # . . . #
            . # # # .
            . . . . .
            `)
        basic.pause(200)
    } else if (20 > input.temperature()) {
        basic.pause(200)
        basic.showLeds(`
            . # . # .
            . . . . .
            . # # # .
            # . . . #
            . . . . .
            `)
        basic.pause(200)
    }
})
