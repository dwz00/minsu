document.addEventListener('DOMContentLoaded', function() {
    const params = new URLSearchParams(window.location.search);
    const roomName = params.get('room');
    const room = ROOM_DATA[roomName];

    if (!room) {
        document.body.innerHTML = '<div style="text-align:center;padding:100px 20px;"><h2>房间不存在</h2><a href="index.html" class="btn-primary" style="margin-top:20px;">返回首页</a></div>';
        return;
    }

    document.title = roomName + ' - 云栖山舍';
    document.getElementById('detailRoomName').textContent = roomName;
    document.getElementById('detailRoomSubtitle').textContent = room.size + ' | ' + room.bed + ' | ' + room.view;
    document.getElementById('detailDesc').textContent = room.detailDesc;
    document.getElementById('detailPrice').textContent = '¥' + room.price;
    document.getElementById('detailSize').textContent = room.size;
    document.getElementById('detailBed').textContent = room.bed;
    document.getElementById('detailView').textContent = room.view;
    document.getElementById('detailGuests').textContent = room.maxGuests;

    const galleryGrid = document.getElementById('galleryGrid');
    const imgs = room.images;
    const allImages = [
        { bg: imgs.room.bg, label: imgs.room.label, type: 'room' },
        { bg: imgs.bed.bg, label: imgs.bed.label, type: 'bed' },
        { bg: imgs.bathroom.bg, label: imgs.bathroom.label, type: 'bathroom' },
        ...imgs.other.map(o => ({ bg: o.bg, label: o.label, type: 'other' }))
    ];

    allImages.forEach(img => {
        const div = document.createElement('div');
        div.className = 'gallery-item ' + img.type;
        div.innerHTML = '<div class="gallery-img" style="background:' + img.bg + ';"><span>' + img.label + '</span></div>';
        galleryGrid.appendChild(div);
    });

    const amenityList = document.getElementById('amenityList');
    room.amenities.forEach(a => {
        const li = document.createElement('li');
        li.textContent = a;
        amenityList.appendChild(li);
    });

    const bookLink = document.getElementById('bookLink');
    bookLink.href = 'index.html?book=' + encodeURIComponent(roomName);
});
