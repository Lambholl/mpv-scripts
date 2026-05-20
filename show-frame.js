// var assdraw = require('mp.assdraw');
var oscId = 53;
var ov;
var isActive = false;

function update_frame_number() {
    var frame_num = mp.get_property_number("estimated-frame-number");
    var total = mp.get_property_number("estimated-frame-count");
    if (!total) {
        return;
    }
    // print('frame_num: '+frame_num);

    ov.data = '{\\fs40}'+frame_num+' / '+total;
    ov.update();
}

function toggleShowFrames() {
    print('Message Received');
    if (!isActive) {
        ov = mp.create_osd_overlay("ass-events");
        mp.observe_property('time-pos', 'number', update_frame_number);
    } else {
        ov.remove();
        mp.unobserve_property(update_frame_number);
    }
    isActive = !isActive;
}

mp.register_script_message('show-frame', toggleShowFrames);
// print(mp.get_script_name())

