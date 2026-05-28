ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([682747.560329, 9187656.528720, 699581.639365, 9198357.077872]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_aksesibilitaskeuniversitas_1 = new ol.format.GeoJSON();
var features_aksesibilitaskeuniversitas_1 = format_aksesibilitaskeuniversitas_1.readFeatures(json_aksesibilitaskeuniversitas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_aksesibilitaskeuniversitas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitaskeuniversitas_1.addFeatures(features_aksesibilitaskeuniversitas_1);
var lyr_aksesibilitaskeuniversitas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitaskeuniversitas_1, 
                style: style_aksesibilitaskeuniversitas_1,
                popuplayertitle: 'aksesibilitas ke universitas',
                interactive: true,
    title: 'aksesibilitas ke universitas<br />\
    <img src="styles/legend/aksesibilitaskeuniversitas_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitaskeuniversitas_1_1.png" /> 2,4km (30 menit)<br />' });
var format_PTNdiSurabaya_2 = new ol.format.GeoJSON();
var features_PTNdiSurabaya_2 = format_PTNdiSurabaya_2.readFeatures(json_PTNdiSurabaya_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PTNdiSurabaya_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNdiSurabaya_2.addFeatures(features_PTNdiSurabaya_2);
var lyr_PTNdiSurabaya_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNdiSurabaya_2, 
                style: style_PTNdiSurabaya_2,
                popuplayertitle: 'PTN di Surabaya',
                interactive: true,
    title: 'PTN di Surabaya<br />\
    <img src="styles/legend/PTNdiSurabaya_2_0.png" /> ITS<br />\
    <img src="styles/legend/PTNdiSurabaya_2_1.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNdiSurabaya_2_2.png" /> UNAIR<br />\
    <img src="styles/legend/PTNdiSurabaya_2_3.png" /> UNESA<br />\
    <img src="styles/legend/PTNdiSurabaya_2_4.png" /> UPNV Jatim<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_aksesibilitaskeuniversitas_1.setVisible(true);lyr_PTNdiSurabaya_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_aksesibilitaskeuniversitas_1,lyr_PTNdiSurabaya_2];
lyr_aksesibilitaskeuniversitas_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNdiSurabaya_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Rangking QS WUR': 'Rangking QS WUR', 'Tahun didirikan': 'Tahun didirikan', 'Fakultas': 'Fakultas', 'Foto': 'Foto', });
lyr_aksesibilitaskeuniversitas_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNdiSurabaya_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Rangking QS WUR': 'TextEdit', 'Tahun didirikan': 'Range', 'Fakultas': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_aksesibilitaskeuniversitas_1.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - always visible', });
lyr_PTNdiSurabaya_2.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - visible with data', 'Kampus': 'inline label - always visible', 'Rangking QS WUR': 'no label', 'Tahun didirikan': 'no label', 'Fakultas': 'no label', 'Foto': 'no label', });
lyr_PTNdiSurabaya_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});