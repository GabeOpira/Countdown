"use strict";

const getElement = selector => document.querySelector(selector);

// holds the interval timer so it can be cancelled
let timer = null;

// calculate and display the time until (or since) the event
const showCountdown = (eventName, eventDate) => {
    const messageLbl = getElement("#message");
    const displayDate = eventDate.toDateString();
    const msFromToday = eventDate.getTime() - new Date().getTime();

    if (msFromToday > 0) {
        // future event: break the total seconds into days, hours, minutes, seconds
        let seconds = Math.floor(msFromToday / 1000);

        const days = Math.floor(seconds / 86400);   // 86400 seconds in a day
        seconds = seconds % 86400;                  // seconds left after the days

        const hours = Math.floor(seconds / 3600);   // 3600 seconds in an hour
        seconds = seconds % 3600;

        const minutes = Math.floor(seconds / 60);   // 60 seconds in a minute
        seconds = seconds % 60;

        messageLbl.textContent = `${days} days, ${hours} hours, ${minutes} minutes, ` +
            `${seconds} seconds until ${eventName} (${displayDate})`;
    } else {
        // today or past event: stop the timer and show the original message
        clearInterval(timer);
        const msForOneDay = 24 * 60 * 60 * 1000;   // hrs * mins * secs * milliseconds
        const daysToDate = Math.ceil(msFromToday / msForOneDay);

        if (daysToDate == 0) {
            messageLbl.textContent = `Hooray! Today is ${eventName}! (${displayDate})`;
        } else {
            messageLbl.textContent = `${eventName} happened ${Math.abs(daysToDate)} ` +
                `day(s) ago. (${displayDate})`;
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {
        // cancel any countdown that's already running
        clearInterval(timer);

        const eventName = getElement("#event").value;
        const eventDateString = getElement("#date").value;
        const messageLbl = getElement("#message");

        // make sure user entered event and date
        if (eventName == "" || eventDateString == "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // convert event date string to Date object and check for validity
        const eventDate = new Date(eventDateString);
        if (eventDate.toString() == "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        // show the countdown now, then update it every second for future events
        showCountdown(eventName, eventDate);
        if (eventDate > new Date()) {
            timer = setInterval(() => showCountdown(eventName, eventDate), 1000);
        }
    });

    // set focus on first text box
    getElement("#event").focus();
});