const arena = document.getElementById("suggestion_arena");
const box = document.getElementById("suggestion_box");

const has_mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches; // so it only runs away if you're on computer

if (arena && box && has_mouse){
    const keepaway_distance = 250;
    let cornered = false;

    arena.classList.add("runaway");

    const max_x = () => arena.clientWidth - box.offsetWidth;
    const max_y = () => arena.clientHeight - box.offsetHeight;
    const clamp = (value, max) => Math.max(0, Math.min(value, max));

    let x= max_x() /2;
    let y = max_y() /2;

    function draw() {
        box.style.left = x + "px";
        box.style.top = y + "px";
    }
    draw();

    document.addEventListener("pointermove", (event) => {
        if (event.pointerType == "touch") return;
        
        const rect = arena.getBoundingClientRect();
        const mouse_x = event.clientX - rect.left - arena.clientLeft;
        const mouse_y = event.clientY - rect.top - arena.clientTop;

        // direction and distance from middle of box
        const dx = x + box.offsetWidth / 2 - mouse_x;
        const dy = y + box.offsetHeight / 2 - mouse_y;
        const distance = Math.hypot(dx, dy) || 1;

        if (distance >= keepaway_distance){
            cornered = false;
            return;
        }

        if (cornered) return; // if in the corner, it's clickable 

        const push = keepaway_distance - distance;
        x = clamp(x+(dx/distance) * push, max_x());
        y = clamp(y+(dy/distance) * push, max_y());
        draw();

        // i dont think i need the cornered variable, it makes things too easy
        // i left previous code here if i ever need to undo it, it just basically checks if it's... well, cornered
        cornered = false //((x === 0 || x === max_x()) && (y === 0 || y === max_y()));
    });

    //keeping it inside the window if it's resized
    window.addEventListener("resize", () =>{
        x = clamp(x, max_x());
        y = clamp(y, max_y());
        draw();
    });
}