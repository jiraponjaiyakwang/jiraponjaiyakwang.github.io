// Define a new element template with default properties
let newElement = {
    showing: false,
    gridId: undefined,
}

// Get all elements with the class 'grid'
let gridAll = document.getElementsByClassName('grid');
let gridNew = undefined;

// Function to initialize grid elements with the properties of newElement
function initializeGridElements() {
    for (let i = 0; i < gridAll.length; i++) {
        gridAll[i].showing = newElement.showing;
        gridAll[i].gridId = newElement.gridId;
    }
}

// Function to show a specific grid by its ID
function showGrid(gridId) {
    // Get the new grid element by its ID
    gridNew = document.getElementById(gridId);
    gridNew.gridId = gridId;

    // Find all elements that are currently showing
    let deleteGrid = Array.from(gridAll).filter(element => element.showing === true);
    console.log(deleteGrid.length);

    // Hide all currently showing elements
    for (let i = 0; i < deleteGrid.length; i++) {
        deleteGrid[i].showing = false;
        console.log('delete' + deleteGrid[i].id + ' : ' + deleteGrid[i].showing);
    }
        
    if (gridNew) {
        // Assign new properties to all grid elements
        for (let i = 0; i < gridAll.length; i++) {
            gridAll[i].showing = false;
            console.log(gridAll[i].id + ' : ' + gridAll[i].showing);
        }
        // Set the new grid element to showing
        gridNew.showing = true;
        console.log(gridNew.gridId, gridNew.showing);
        
        // Uncomment the following line if you have additional logic in changeShow
        // changeShow();
    }
}

// Function to change the showing state of grid elements (currently not used)
function changeShow() {
    let deleteGrid = document.querySelectorAll('[showing=true]');
    for (let i = 0; i < gridAll.length; i++) {
        if (gridAll[i].showing == false) {
            // Add your logic here
        }
    }
}

// Initialize grid elements when the DOM content is fully loaded
document.addEventListener('DOMContentLoaded', initializeGridElements);