// Enmanuel Morillo
// 12/2/2026
// help.js - lists places where people can get in-person tech help

// HelpPlace template - every place on the page gets the same info
function HelpPlace(name, type, location, phone, hours, isFree, goodFor) {
	this.name = name;
	this.type = type;
	this.location = location;
	this.phone = phone;
	this.hours = hours;
	this.isFree = isFree;
	this.goodFor = goodFor;

	this.getTypeLabel = function() {
		if (this.type === 'campus') {
			return 'On Campus';
		} else if (this.type === 'library') {
			return 'Library';
		} else {
			return 'Store';
		}
	};

	this.getCostText = function() {
		if (this.isFree) {
			return 'Free';
		} else {
			return 'Free advice, repairs may cost money';
		}
	};

	this.getMapLink = function() {
		return 'https://www.google.com/maps/search/?api=1&query=' + this.name + ' ' + this.location;
	};
}

// my places
var uriDesk = new HelpPlace('URI IT Service Desk', 'campus', 'Carothers Library, bottom level, Kingston, RI',
	'(401) 874-4357', 'Walk-in, Monday to Friday, 8am to 5pm', true,
	'URI accounts, Brightspace, Wi-Fi and laptop problems');

var appleStore = new HelpPlace('Apple Providence Place', 'store', '20 Providence Place, Providence, RI',
	'(401) 533-9400', 'Make a Genius Bar reservation before you go', false,
	'iPhones, iPads, Macs and other Apple devices');

var geekSquad = new HelpPlace('Best Buy Geek Squad (Warwick)', 'store', '24 Universal Blvd, Warwick, RI',
	'(401) 826-7007', 'Schedule a Geek Squad appointment online before you go', false,
	'Laptops, phones, TVs and most brands, not just Apple');

var warwickLib = new HelpPlace('Warwick Public Library', 'library', 'Warwick, RI',
	'(401) 739-5440 x4', 'By appointment, 30 minutes', true,
	'Learning the basics like email, apps and Wi-Fi');

var cranstonLib = new HelpPlace('Cranston Public Library', 'library', 'Cranston, RI',
	'(401) 943-9080 x3', 'By appointment, 1 hour', true,
	'Step-by-step help with Windows and devices (they cannot repair broken ones)');

var rogersLib = new HelpPlace('Rogers Free Library', 'library', 'Bristol, RI',
	'(401) 253-6948', 'Walk-in tech help on Tuesdays, 3pm to 6pm', true,
	'Computer, phone, tablet and e-reader questions');

var places = [uriDesk, appleStore, geekSquad, warwickLib, cranstonLib, rogersLib];

// adds one place card to the page
function displayPlace(place) {
	var list = document.getElementById('place-list');

	var card = '<article class="card place-card">';
	card += '<span class="place-tag tag-' + place.type + '">' + place.getTypeLabel() + '</span>';
	card += '<h3>' + place.name + '</h3>';
	card += '<p><strong>Where:</strong> ' + place.location + '</p>';
	card += '<p><strong>Phone:</strong> ' + place.phone + '</p>';
	card += '<p><strong>When:</strong> ' + place.hours + '</p>';
	card += '<p><strong>Cost:</strong> ' + place.getCostText() + '</p>';
	card += '<p><strong>Good for:</strong> ' + place.goodFor + '</p>';
	card += '<a class="map-link" href="' + place.getMapLink() + '" target="_blank">Get directions</a>';
	card += '</article>';

	list.innerHTML += card;
}

// shows only the places that match the button that was clicked
function showPlaces(type) {
	var list = document.getElementById('place-list');
	var count = 0;

	list.innerHTML = '';

	for (var i = 0; i < places.length; i++) {
		if (type === 'all' || places[i].type === type) {
			displayPlace(places[i]);
			count++;
		}
	}

	document.getElementById('place-count').innerHTML = 'Showing ' + count + ' place(s)';

	var buttons = document.getElementsByClassName('filter-btn');
	for (var j = 0; j < buttons.length; j++) {
		buttons[j].className = 'filter-btn';
	}
	document.getElementById('filter-' + type).className = 'filter-btn active';
}

document.getElementById('filter-all').addEventListener('click', function() {
	showPlaces('all');
});

document.getElementById('filter-campus').addEventListener('click', function() {
	showPlaces('campus');
});

document.getElementById('filter-library').addEventListener('click', function() {
	showPlaces('library');
});

document.getElementById('filter-store').addEventListener('click', function() {
	showPlaces('store');
});

showPlaces('all');