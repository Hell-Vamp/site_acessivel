$(document).ready(function () {
    var font = 1;

    $('#hc_btn').click(function () {
        if ($(':root').hasClass('hc_root')) {
            $(':root').removeClass('hc_root')
        } else {
            $(':root').addClass('hc_root')
        }
    })

    function mapValue(value, inMin, inMax, outMin, outMax) {
        return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
    }

    $('#au_font').click(function () {
        if ($(window).width() >= 700) {
            $(':root').css({
                '--primary-b-font': mapValue(800 + (10 * font), 800, 1000, 800, 1000) + '%',
                '--primary-font': mapValue(400 + (10 * font), 400, 600, 400, 600) + '%',
                '--secondary-font': mapValue(140 + (10 * font), 140, 400, 140, 400) + '%',
            })
        } else {
            $(':root').css({
                '--primary-b-font': mapValue(300 + (10 * font), 300, 500, 300, 500) + '%',
                '--primary-font': mapValue(200 + (10 * font), 200, 400, 200, 400) + '%',
                '--secondary-font': mapValue(100 + (10 * font), 100, 200, 100, 200) + '%',
            })
        }
        font = font + 1;
    })

    $('#dm_font').click(function () {
        if ($(window).width() >= 700) {
            $(':root').css({
                '--primary-b-font': mapValue(800 - (10 * font), 800, 1000, 800, 1000) + '%',
                '--primary-font': mapValue(400 - (10 * font), 400, 600, 400, 600) + '%',
                '--secondary-font': mapValue(140 - (10 * font), 140, 400, 140, 400) + '%',
            })
        } else {
            $(':root').css({
                '--primary-b-font': mapValue(300 - (10 * font), 300, 500, 300, 500) + '%',
                '--primary-font': mapValue(200 - (10 * font), 200, 400, 200, 400) + '%',
                '--secondary-font': mapValue(100 - (10 * font), 100, 200, 100, 200) + '%',
            })
        }

        if (font > 1) {
            font = font - 1;
        }
    })
})