// NAVIGATION
function showPage(pageId, button) {

    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    document.getElementById(pageId).classList.add("active");

    // Remove active navigation
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    // Activate clicked button
    button.classList.add("active");

    // Scroll to top
    window.scrollTo(0, 0);
}

// REFRESH BUTTON
function refreshData() {

    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("lastUpdate").textContent = time;

    alert("Solar monitoring data refreshed!");
}
