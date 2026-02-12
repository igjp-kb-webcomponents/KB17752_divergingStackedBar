import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";

import {
    IgcLegendModule,
    IgcDataChartCoreModule,
    IgcDataChartCategoryCoreModule,
    IgcDataChartCategoryModule,
    IgcDataChartInteractivityModule,
    IgcDataChartVerticalCategoryModule,
    IgcDataChartAnnotationModule,
    IgcDataChartComponent,
    IgcDataChartStackedModule,
    IgcStackedFragmentSeriesModule,
    IgcStackedBarSeriesComponent,
    IgcNumericXAxisComponent,
    IgcCategoryYAxisComponent
} from "@infragistics/igniteui-webcomponents-charts";

import { ModuleManager } from "@infragistics/igniteui-webcomponents-core";

ModuleManager.register(
    IgcLegendModule,
    IgcDataChartCoreModule,
    IgcDataChartCategoryCoreModule,
    IgcDataChartCategoryModule,
    IgcDataChartInteractivityModule,
    IgcDataChartVerticalCategoryModule,
    IgcDataChartAnnotationModule,
    IgcDataChartStackedModule,
    IgcStackedFragmentSeriesModule);

const leftData = [
    { Label: "2005", Value1: 11, Value2: 17, Value3: 25 },
    { Label: "2006", Value1: 15, Value2: 15, Value3: 30 },
    { Label: "2007", Value1: 20, Value2: 10, Value3: 33 },
    { Label: "2008", Value1: 25, Value2: 15, Value3: 28 },
    { Label: "2009", Value1: 34, Value2: 20, Value3: 21 },
    { Label: "2010", Value1: 51, Value2: 13, Value3: 13 },
]

const rightData = [
    { Label: "2005", Value1: 5, Value2: 10, Value3: 23 },
    { Label: "2006", Value1: 10, Value2: 21, Value3: 22 },
    { Label: "2007", Value1: 12, Value2: 19, Value3: 32 },
    { Label: "2008", Value1: 10, Value2: 20, Value3: 28 },
    { Label: "2009", Value1: 22, Value2: 15, Value3: 30 },
    { Label: "2010", Value1: 35, Value2: 25, Value3: 28 },
]

const leftBarChart = document.getElementById('leftBarChart') as IgcDataChartComponent;
leftBarChart.dataSource = leftData;
const stackedSeriesLeft = document.getElementById('stackedSeriesLeft') as IgcStackedBarSeriesComponent;
const xAxisLeft = document.getElementById("xAxisLeft") as IgcNumericXAxisComponent;
const yAxisLeft = document.getElementById("yAxisLeft") as IgcCategoryYAxisComponent;
stackedSeriesLeft.xAxis = xAxisLeft;
stackedSeriesLeft.yAxis = yAxisLeft;

const rightBarChart = document.getElementById('rightBarChart') as IgcDataChartComponent;
rightBarChart.dataSource = rightData;
const stackedSeriesRight = document.getElementById('stackedSeriesRight') as IgcStackedBarSeriesComponent;
const xAxisRight = document.getElementById("xAxisRight") as IgcNumericXAxisComponent;
const yAxisRight = document.getElementById("yAxisRight") as IgcCategoryYAxisComponent;
stackedSeriesRight.xAxis = xAxisRight;
stackedSeriesRight.yAxis = yAxisRight;

