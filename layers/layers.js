var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Puntosapartirdetabla_1 = new ol.format.GeoJSON();
var features_Puntosapartirdetabla_1 = format_Puntosapartirdetabla_1.readFeatures(json_Puntosapartirdetabla_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Puntosapartirdetabla_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Puntosapartirdetabla_1.addFeatures(features_Puntosapartirdetabla_1);
var lyr_Puntosapartirdetabla_1 = new ol.layer.Heatmap({
                declutter: false,
                source:jsonSource_Puntosapartirdetabla_1, 
                radius: 9 * 2,
                gradient: ['#ffff84', '#ffff00', '#ffdd00', '#ffbb00', '#ff9900', '#ff6600', '#f04420', '#c00000'],
                blur: 15,
                shadow: 250,
                title: 'Puntos a partir de tabla'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_Puntosapartirdetabla_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_Puntosapartirdetabla_1];
