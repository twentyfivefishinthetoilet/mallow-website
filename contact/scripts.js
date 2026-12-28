// modified version of Ethan's Snowflake Fall using CSS & JS (https://codepen.io/ethancopping/pen/ExrGYGG?editors=0110)
document.addEventListener("DOMContentLoaded", function() {
    const snow_container = document.querySelector(".snow_container");

    const particles_per_thousand_px = 0.1;
    const fall_speed = 1.10;
    const pause_when_not_active = false;
    const max_snowflakes = 200;
    const snowflakes = [];

    const is_desktop = window.matchMedia("(min-width: 768px)").matches;
    const desktop_query = window.matchMedia("(min-width: 768px)");

    let snowflake_interval;
    let is_tab_active = !document.hidden; 

    function reset_snow(snowflake){
        const size = Math.random() * 10 + 2;
        const viewport_w = window.innerWidth - size;
        const viewport_h = window.innerHeight;

        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${Math.random() * viewport_w}px`;
        snowflake.style.top = `-${size}px`;

        const animation_duration = (Math.random() * 3 + 2) / fall_speed;
        snowflake.style.animationDuration = `${animation_duration}s`;
        snowflake.style.animationTimingFunction = "linear";
        snowflake.style.animationName = Math.random() < 0.5 ? "fall" : "diagonal-fall";

        setTimeout(() => {
            if (parseInt(snowflake.style.top, 10)<viewport_h){
                reset_snow(snowflake);
            } else {
                snowflake.remove();

                const index = snowflakes.indexOf(snowflake);
                if (index !== -1) {
                    snowflakes.splice(index, 1);
                }
            }
        }, animation_duration*1000);
    }

    function create_snowflake(){
        if (snowflakes.length < max_snowflakes){
            const snowflake = document.createElement("div");
            snowflake.classList.add("snowflake");
            snowflakes.push(snowflake);
            snow_container.appendChild(snowflake);
            reset_snow(snowflake)
        }
    }

    function generate_snow(){
        const number_of_particles = Math.ceil((window.innerWidth * window.innerHeight) / 1000) * particles_per_thousand_px;
        const interval = 5000 / number_of_particles;

        clearInterval(snowflake_interval);
        snowflake_interval = setInterval(() => {
            if (is_tab_active && snowflakes.length < max_snowflakes) {
                requestAnimationFrame(create_snowflake);
            }
        }, interval);
    }

    function handle_vis_change(){
        if (!pause_when_not_active) return;

        is_tab_active = !document.hidden;
        if (is_tab_active){
            generate_snow();
        }
        else {
            clearInterval(snowflake_interval);
        }
    }

    function handle_screen_change(){
        if (desktop_query.matches) {
            generate_snow();
        } else {
            clearInterval(snowflake_interval);

            snowflakes.forEach(snowflake => snowflake.remove());
            snowflakes.length = 0;
        }
    }

    if (is_desktop){
        generate_snow();
    }

    desktop_query.addEventListener("change", handle_screen_change);
    handle_screen_change();

    window.addEventListener("resize", () => {
        clearInterval(snowflake_interval);
        setTimeout(generate_snow, 1000);
    });

    document.addEventListener("visibilitychange", handle_vis_change);
})