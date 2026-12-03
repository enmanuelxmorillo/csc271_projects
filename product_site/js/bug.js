// Enmanuel [Last Name]
// 12/2/2026
// bugs.js - makes Bug objects for BugFlow and shows them on the home page

// AI-assisted suggestion: Claude helped me Orgqanize and fix all indetaions as well as add suggested comments 

// Bug template - every bug gets the same properties and methods
function Bug(title, priority, status, assignee, hoursEstimated, hoursWorked) {
	this.title = title;
	this.priority = priority;
	this.status = status;
	this.assignee = assignee;
	this.hoursEstimated = hoursEstimated;
	this.hoursWorked = hoursWorked;

	// how many hours are left to fix it
	this.getHoursLeft = function() {
		return this.hoursEstimated - this.hoursWorked;
	};

	// adds time someone spent working on the bug
	this.addHours = function(hours) {
		this.hoursWorked = this.hoursWorked + hours;
	};

	// closes the bug once it's fixed
	this.markFixed = function() {
		this.status = 'Fixed';
		this.hoursWorked = this.hoursEstimated;
	};
}

// my two example bugs
var loginBug = new Bug('Login button not working on phones', 'High', 'Open', 'Maya', 6, 2);
var exportBug = new Bug('CSV export cuts off the last row', 'Medium', 'In Progress', 'Jordan', 4, 1);

// puts one bug's info into a card on the page
function displayBugCard(cardNum, title, priority, status, assignee, hoursLeft) {
	var card = document.getElementsByClassName('bug-card')[cardNum];

	card.innerHTML += '<h3>' + title + '</h3>';
	card.innerHTML += '<p><strong>Priority:</strong> ' + priority + '</p>';
	card.innerHTML += '<p><strong>Status:</strong> <span id="status' + cardNum + '">' + status + '</span></p>';
	card.innerHTML += '<p><strong>Assigned to:</strong> ' + assignee + '</p>';
	card.innerHTML += '<p><strong>Hours left:</strong> <span id="hours' + cardNum + '">' + hoursLeft + '</span></p>';
}

// Jordan worked 2 more hours on the export bug
exportBug.addHours(2);

// show both bugs on the page
displayBugCard(0, loginBug.title, loginBug.priority, loginBug.status, loginBug.assignee, loginBug.getHoursLeft());
displayBugCard(1, exportBug.title, exportBug.priority, exportBug.status, exportBug.assignee, exportBug.getHoursLeft());

// when the button is clicked, mark the login bug fixed and update its card
function fixLoginBug() {
	loginBug.markFixed();
	document.getElementById('status0').innerHTML = loginBug.status;
	document.getElementById('hours0').innerHTML = loginBug.getHoursLeft();
}

var fixButton = document.getElementById('fix-btn');
fixButton.addEventListener('click', fixLoginBug);