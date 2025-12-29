fetch('data.json')
.then(response => response.json())
.then(data => {

    document.getElementById("visitors").innerText = data.totalVisitors;
    document.getElementById("pageViews").innerText = data.pageViews;
    document.getElementById("bounceRate").innerText = data.bounceRate;

    // Traffic Trend Chart
    new Chart(document.getElementById("trafficChart"), {
        type: 'line',
        data: {
            labels: data.dailyTraffic.map(d => d.day),
            datasets: [{
                label: 'Daily Visitors',
                data: data.dailyTraffic.map(d => d.visitors),
                fill: false
            }]
        }
    });

    // Device Chart
    new Chart(document.getElementById("deviceChart"), {
        type: 'pie',
        data: {
            labels: Object.keys(data.devices),
            datasets: [{
                data: Object.values(data.devices)
            }]
        }
    });
});
