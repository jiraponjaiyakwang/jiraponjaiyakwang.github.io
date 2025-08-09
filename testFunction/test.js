let newElement = {
    showing: false,
    gridId: undefined,
}
let gridAll = document.getElementsByClassName('grid');
let gridNew = undefined;

function initializeGridElements() {
    for (let i = 0; i < gridAll.length; i++) {
        gridAll[i].showing = newElement.showing;
        gridAll[i].gridId = newElement.gridId;
    }
}

function showGrid(gridId) {
    gridNew = document.getElementById(gridId);
    gridNew.gridId = gridId;

    let deleteGrid = Array.from(gridAll).filter(element => element.showing === true);
        console.log(deleteGrid.length);
        for (let i = 0; i < deleteGrid.length; i++) {
            deleteGrid[i].showing = false;
            console.log('delete' + deleteGrid[i].id + ' : ' + deleteGrid[i].showing);
        }
        
    if (gridNew) {

        // Assign new properties
        for (let i = 0; i < gridAll.length; i++) {
            gridAll[i].showing = false
            console.log(gridAll[i].id + ' : ' + gridAll[i].showing)
        }
        gridNew.showing = true
        console.log(gridNew.gridId, gridNew.showing);
        //////////////////////////////////////////////////////////////////////////
        
        //changeShow();
    }
}

function changeShow() {
    let deleteGrid = document.querySelectorAll('[showing=true]')
    for (let i = 0; i < gridAll.length; i++) {
        if (gridAll[i].showing == false) {


        }
    }
}