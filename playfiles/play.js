document.addEventListener("DOMContentLoaded", function () {
    const img = document.getElementById("cannon");

    if (img) {
        function mouse(evt) {
            const rect = img.getBoundingClientRect();

            const center_x = rect.left + rect.width / 2;
            const center_y = rect.top + rect.height / 2;

            const mouse_x = evt.clientX;
            const mouse_y = evt.clientY;

            const radians = Math.atan2(
                mouse_x - center_x,
                mouse_y - center_y
            );

            const degree = radians * (180 / Math.PI) * -1 + 180;

            img.style.transform = `rotate(${degree}deg)`;
        }

        document.addEventListener("mousemove", mouse);
    }
});