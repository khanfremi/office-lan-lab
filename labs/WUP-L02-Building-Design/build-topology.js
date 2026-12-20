// Builds the WUP-L02-Building-Design topology in Cisco Packet Tracer 9.2.0.
// Places, names and cables the devices. It sets no switch configuration.
// Runs as a PT Script Module. Startup: On Demand. Security privileges that worked:
// Application, Activity, Change User Interface, Get Network Info, Change Network Info, Simulation, Miscellaneous UI.
// If all devices already exist, it only moves them and sets the building picture. Cables and configuration stay.
// On another PC, change the paths in ICON_FOLDER and BACKGROUND.
// For another lab, change the DEVICES and LINKS lists, add any new model to ICONS, and change or empty BACKGROUND.

var STRAIGHT = 8100;
var CROSS = 8101;

// Device pictures used in place of the standard symbols. Models not listed keep the standard symbol.
var ICON_FOLDER = "C:/Users/Fazli/Documents/Lab-Automation/01-warmup-office-lan/labs/WUP-L02-Building-Design/icons/";
var ICONS = {
    "3560-24PS": "switch-3560.png",
    "2960-24TT": "switch-2960.png"
};

// Picture behind the topology. The device positions below match it. Use "" for none.
var BACKGROUND = "C:/Users/Fazli/Documents/Lab-Automation/01-warmup-office-lan/labs/WUP-L02-Building-Design/building-background.png";

// name, model, device type, centre x, centre y
var DEVICES = [
    ["HQ-SW01", "3560-24PS", 16, 490, 655],
    ["HQ-SW02", "3560-24PS", 16, 650, 655],
    ["HQ-SW03", "2960-24TT", 1, 940, 513],
    ["HQ-SW04", "2960-24TT", 1, 940, 378],
    ["HQ-SW05", "2960-24TT", 1, 940, 243],
    ["HQ-SW06", "2960-24TT", 1, 940, 108],
    ["HQ-SALES-PC01", "PC-PT", 8, 1060, 513],
    ["HQ-HR-PC01", "PC-PT", 8, 1060, 378],
    ["HQ-IT-PC01", "PC-PT", 8, 1060, 243],
    ["HQ-FINANCE-PC01", "PC-PT", 8, 1060, 108]
];

// device, port, device, port, cable
var LINKS = [
    ["HQ-SW01", "GigabitEthernet0/1", "HQ-SW02", "GigabitEthernet0/1", CROSS],
    ["HQ-SW01", "FastEthernet0/3", "HQ-SW03", "GigabitEthernet0/1", CROSS],
    ["HQ-SW01", "FastEthernet0/4", "HQ-SW04", "GigabitEthernet0/1", CROSS],
    ["HQ-SW01", "FastEthernet0/5", "HQ-SW05", "GigabitEthernet0/1", CROSS],
    ["HQ-SW01", "FastEthernet0/6", "HQ-SW06", "GigabitEthernet0/1", CROSS],
    ["HQ-SW02", "FastEthernet0/3", "HQ-SW03", "GigabitEthernet0/2", CROSS],
    ["HQ-SW02", "FastEthernet0/4", "HQ-SW04", "GigabitEthernet0/2", CROSS],
    ["HQ-SW02", "FastEthernet0/5", "HQ-SW05", "GigabitEthernet0/2", CROSS],
    ["HQ-SW02", "FastEthernet0/6", "HQ-SW06", "GigabitEthernet0/2", CROSS],
    ["HQ-SW03", "FastEthernet0/1", "HQ-SALES-PC01", "FastEthernet0", STRAIGHT],
    ["HQ-SW04", "FastEthernet0/1", "HQ-HR-PC01", "FastEthernet0", STRAIGHT],
    ["HQ-SW05", "FastEthernet0/1", "HQ-IT-PC01", "FastEthernet0", STRAIGHT],
    ["HQ-SW06", "FastEthernet0/1", "HQ-FINANCE-PC01", "FastEthernet0", STRAIGHT]
];

function applyLayout(problems) {
    var network = ipc.network();
    for (var i = 0; i < DEVICES.length; i++) {
        var device = network.getDevice(DEVICES[i][0]);
        if (!device || !device.moveToLocationCentered(DEVICES[i][3], DEVICES[i][4])) {
            problems.push("position of " + DEVICES[i][0]);
        }
    }
    if (BACKGROUND) {
        ipc.appWindow().getActiveWorkspace().setLogicalBackgroundPath(BACKGROUND, false);
    }
}

function buildTopology() {
    var workspace = ipc.appWindow().getActiveWorkspace().getLogicalWorkspace();
    var network = ipc.network();
    var problems = [];
    var i;

    // Never build twice: count the devices that are already there.
    var found = 0;
    for (i = 0; i < DEVICES.length; i++) {
        if (network.getDevice(DEVICES[i][0])) {
            found++;
        }
    }
    if (found == DEVICES.length) {
        applyLayout(problems);
        dprint(problems.length == 0 ? "Done: layout applied." : "Failed: " + problems.join("; "));
        return;
    }
    if (found > 0) {
        dprint("Stopped: " + found + " of " + DEVICES.length + " devices already exist. Nothing was changed.");
        return;
    }

    for (i = 0; i < DEVICES.length; i++) {
        var d = DEVICES[i];
        var firstName = workspace.addDevice(d[2], d[1], d[3], d[4]);
        var device = firstName ? network.getDevice(firstName) : null;
        if (!device) {
            problems.push("device " + d[0]);
            continue;
        }
        device.setName(d[0]);
        if (ICONS[d[1]]) {
            try {
                device.setCustomLogicalImage(ICON_FOLDER + ICONS[d[1]]);
            } catch (e) {
                problems.push("icon " + d[0]);
            }
        }
        if (d[2] != 8) {
            device.skipBoot();
        }
    }

    for (i = 0; i < LINKS.length; i++) {
        var l = LINKS[i];
        if (!workspace.createLink(l[0], l[1], l[2], l[3], l[4])) {
            problems.push("cable " + l[0] + " " + l[1] + " to " + l[2] + " " + l[3]);
        }
    }

    applyLayout(problems);

    if (problems.length == 0) {
        dprint("Done: " + DEVICES.length + " devices and " + LINKS.length + " cables.");
    } else {
        dprint("Failed: " + problems.join("; "));
    }
}

function main() {
    buildTopology();
}

function cleanUp() {
}
