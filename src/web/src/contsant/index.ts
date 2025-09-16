export enum ControlRangeType {
    /**
     * 全选（反选）
     */
    ALL = 1,
    /**
     * 多选（正选）
     */
    MULTI = 2,
}

export enum OriginDefaultValue {
    /** 当前值 */
    currentValue = 0,
    /** 第一项文本/最小项数值/最早时间 */
    firstOrMinValue = 1,
    /** 最后一项文本/最大项数值/最晚时间 */
    lastOrMaxValue = 2,
}

export const ControlTimeGroupQuickDateSetting = [
    {
        id: 'quick_date_setting_current_day',
        name: BI.i18nText('BI-Design_Current_Day'),
        dateIntervalValue: {
            start: {
                type: 2,
                value: {
                    day: 0,
                    position: 1,
                },
            },
            end: {
                type: 2,
                value: {
                    day: 0,
                    position: 1,
                },
            },
        },
    },
    {
        id: 'quick_date_setting_current_week',
        name: BI.i18nText('BI-Design_Current_Week'),
        dateIntervalValue: {
            start: {
                type: 2,
                value: {
                    week: 0,
                    position: 2,
                },
            },
            end: {
                type: 2,
                value: {
                    week: 0,
                    position: 3,
                },
            },
        },
    },
    {
        id: 'quick_date_setting_current_month',
        name: BI.i18nText('BI-Design_Current_Month'),
        dateIntervalValue: {
            start: {
                type: 2,
                value: {
                    month: 0,
                    position: 2,
                },
            },
            end: {
                type: 2,
                value: {
                    month: 0,
                    position: 3,
                },
            },
        },
    },
    {
        id: 'quick_date_setting_current_quarter',
        name: BI.i18nText('BI-Design_Current_Quarter'),
        dateIntervalValue: {
            start: {
                type: 2,
                value: {
                    quarter: 0,
                    position: 2,
                },
            },
            end: {
                type: 2,
                value: {
                    quarter: 0,
                    position: 3,
                },
            },
        },
    },
    {
        id: 'quick_date_setting_last_seven_days',
        name: BI.i18nText('BI-Design_Last_Seven_Days'),
        dateIntervalValue: {
            start: {
                type: 2,
                value: {
                    day: -7,
                    position: 1,
                },
            },
            end: {
                type: 2,
                value: {
                    day: -1,
                    position: 1,
                },
            },
        },
    },
    {
        id: 'quick_date_setting_last_thirty_days',
        name: BI.i18nText('BI-Design_Last_thirty_Days'),
        dateIntervalValue: {
            start: {
                type: 2,
                value: {
                    day: -30,
                    position: 1,
                },
            },
            end: {
                type: 2,
                value: {
                    day: -1,
                    position: 1,
                },
            },
        },
    },
];

export const QuickDateSettingIds = [
    'quick_date_setting_current_day',
    'quick_date_setting_current_week',
    'quick_date_setting_current_month',
    'quick_date_setting_current_quarter',
    'quick_date_setting_last_seven_days',
    'quick_date_setting_last_thirty_days',
];

export const TARGET_NAME_FIELD_ID = 'target-name-field-id'

export enum EngineType {
    DIRECT = 'direct',
    SPIDER = 'spider',
    UNKNOWN = '__unknown__',
}
export enum EntryType {
    EDIT,
    VIEW,
    /**
     * 公共链接
     */
    SHARE,
    JUMP,
    /**
     * 平台挂出
     */
    MOUNT,
    /**
     * 平台主页
     */
    HOME,
    SHARE_TO_ME,
    /**
     * 发布预览
     */
    PUBLISH_VIEW,
    /**
     * 主题编辑下的预览
     */
    VIEW_IN_EDIT_SUBJECT,
}
export enum FieldState {
    NORMAL = 0,
    FIELD_MISS = 1,
    FIELD_TYPE_ERROR = 2,
    AGG_IN_DETAIL = 3,
    WRONG_FORMULA = 4,
    NO_AUTH = 5,
    RAPID_IN_DETAIL = 6,
    WRONG_GROUP_TYPE = 7,
    FIXED_IN_DETAIL = 8,
    DATA_PREVIEW = 9,
    WRONG_DEF_FORMULA = 10,
    MULTI_TABLES_OUT_SUBJECT = 11,
    DEF_IN_DETAIL = 12,
    NO_RELATED_FIELD = 13,
    TABLE_NEVER_UPDATED = 14,
    TABLE_CONSANGUINITY_LEVEL_LIMIT = 15,
    DETAIL_WINDOW_IN_ANALYSIS = 16,
    REFERENCE_IN_DETAIL = 17,
}
export enum ItemType {
    ANY,
    REPORT = 1,
    WIDGET,
    TABLE,
    ANALYSIS_TABLE,
    DOC,
    SUBJECT = 33,
    SUBJECT_GROUP,
    PACKAGE = 49,
    PACKAGE_GROUP,
    FIELD_GROUP,
    BI_BUSINESS_MODEL = 16,
    DATA_INDICATOR = 65,
    DATA_DIMENSION,
    DATA_BUSINESS_MODEL,
}
export enum ModuleType {
    /**
     * 公共数据
     */
    PUBLIC = 1,
    /**
     * 我的分析
     */
    ANALYSIS,
    /**
     * 模型中心
     */
    MODEL,
}
export enum WidgetModelType {
    /**
     * 主题内模型
     */
    INNER_SUBJECT,
    /**
     * 主题外单表模型
     */
    OUT_SUBJECT,
    INNER_BUSINESS_MODEL,
}

/**
 * 表类型
 */
export const TableType = {
    DATABASE: 1,
    SQL: 2,
    EXCEL: 3,
    ANALYSIS: 4,
    SERVER: 5,
    JDY: 8,
    OLD_FDL: 16,
    /** 外部扩展的表，目前使用的有：FDL */
    EXTERNAL: 9,
    MODEL: 16,
    /** 其他，包含自定义数据集 */
    OTHER: -1,
} as const;

export enum SortType {
    TIME = 1,
    LETTER = 2,
    // 分析主题内的数据搜索，支持自定义排序
    CUSTOM = 3,
}

export enum FieldType {
    NONE = 0,
    /** 文本字段 */
    STRING = 16,
    /** 数值字段 */
    NUMBER = 32,
    /** 日期字段 */
    DATE = 48,
    DATE_TIME = 49,
    /** 记录数 */
    COUNTER = 64,
    ROW = 80,
    /** 指标名称 */
    TARGET_NAME = 96,
    /** 数值计算字段 */
    CALCULATE = 97,
    /** 数值转维度 */
    TRANSFORM_FROM_NUMBER = 98,
    /** 数值计算字段 指标转维度 */
    TRANSFORM_FROM_CALC = 99,
    /** 文本字段 维度转指标 */
    TRANSFORM_FROM_STRING = 100,
    /** 日期字段 维度转指标 */
    TRANSFORM_FROM_DATE = 101,
    /** 带聚合函数的文本计算字段 */
    STRING_FROM_AGG_CALC = 102,
    /** 带聚合函数的日期计算字段 */
    DATE_FROM_AGG_CALC = 103,
    /** 文本计算字段 */
    STRING_CREATED_BY_CALC = 104,
    /** 日期计算字段 */
    DATE_CREATED_BY_CALC = 105,
    /** 文本计算字段 维度转指标 */
    TRANSFORM_FROM_STRING_CREATED_BY_CALC = 106,
    /** 日期计算字段 维度转指标 */
    TRANSFORM_FROM_DATE_CREATED_BY_CALC = 107,
    /**
     * 公共区域文本维度
     */
    STRING_DIMENSION,
    /**
     * 公共区域数值维度
     */
    NUMBER_DIMENSION,
    /**
     * 公共区域日期维度
     */
    DATE_DIMENSION,
    /**
     * 公共区域明细数值指标(目前指标只支持数值）
     */
    NUMBER_INDEX,
    /**
     * 公共区域聚合数值指标(目前指标只支持数值）
     */
    NUMBER_AGG_INDEX,
    /**
     * 文本维度转指标
     */
    TRANSFORM_FROM_STRING_DIMENSION,

    /**
     * 数值维度转指标
     */
    TRANSFORM_FROM_NUMBER_DIMENSION,
    /**
     * 日期维度转指标
     */
    TRANSFORM_FROM_DATE_DIMENSION,
    /**
     * 明细数值指标转维度
     */
    TRANSFORM_FROM_NUMBER_INDEX,
}

const BASE_TYPE = {
    FIELD: 'field',
        CALCULATE: 'calculate',
        TARGET_NAME: 'target_name',
        COUNTER: 'counter',
        AGG_CALC: 'agg_calc',
}
const DATA_TYPE = {
    STRING: 'string',
        NUMBER: 'number',
        DATE: 'date',
}

export const DesignFieldConstant = [
    {
        type: BI.BICst.COLUMN.DATE,
        cls: 'dashboard-dimension-date-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_DATE,
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.DATE,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.DATE,
        groupType: BI.BICst.DESIGN.GROUP.YMD,
    },
    {
        type: BI.BICst.COLUMN.STRING,
        cls: 'dashboard-dimension-string-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_STRING,
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.STRING,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_NUMBER,
        cls: 'dashboard-dimension-number-field-font',
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_NUMBER,
        groupType: BI.BICst.GROUP.NUMBER_GROUP,
    },
    {
        type: BI.BICst.COLUMN.NUMBER,
        cls: 'dashboard-target-number-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_NUMBER,
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.NUMBER,
        groupType: BI.BICst.DESIGN.SUMMARY_TYPE.SUM,
    },
    {
        type: BI.BICst.COLUMN.COUNTER,
        cls: 'dashboard-target-count-field-font',
        baseType: BASE_TYPE.COUNTER,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.COUNTER,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_DATE,
        cls: 'dashboard-target-date-field-font',
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_DATE,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_STRING,
        cls: 'dashboard-target-string-field-font',
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_STRING,
    },
    {
        type: BI.BICst.COLUMN.DATE_DIMENSION,
        cls: 'dashboard-dimension-date-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_DATE_DIMENSION,
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.DATE,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.DATE_DIMENSION,
        groupType: BI.BICst.DESIGN.GROUP.YMD,
    },
    {
        type: BI.BICst.COLUMN.STRING_DIMENSION,
        cls: 'dashboard-dimension-string-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_STRING_DIMENSION,
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.STRING_DIMENSION,
    },
    {
        type: BI.BICst.COLUMN.NUMBER_DIMENSION,
        cls: 'dashboard-dimension-number-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_NUMBER_DIMENSION,
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.NUMBER_DIMENSION,
        groupType: BI.BICst.GROUP.NUMBER_GROUP,
    },
    {
        type: BI.BICst.COLUMN.NUMBER_INDEX,
        cls: 'dashboard-target-number-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_NUMBER_INDEX,
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.NUMBER_INDEX,
        groupType: BI.BICst.DESIGN.SUMMARY_TYPE.SUM,
    },
    {
        type: BI.BICst.COLUMN.NUMBER_AGG_INDEX,
        cls: 'business-model-target-number-cal-field-font',
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.NUMBER_AGG_INDEX,
        groupType: BI.BICst.DESIGN.SUMMARY_TYPE.SUM,
        nativeAgg: true,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_STRING_DIMENSION,
        cls: 'dashboard-target-string-field-font',
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_STRING_DIMENSION,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_NUMBER_DIMENSION,
        cls: 'dashboard-target-number-field-font',
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_NUMBER_DIMENSION,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_DATE_DIMENSION,
        cls: 'dashboard-target-date-field-font',
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_DATE_DIMENSION,
        groupType: BI.BICst.DESIGN.GROUP.YMD,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_NUMBER_INDEX,
        cls: 'dashboard-dimension-number-field-font',
        baseType: BASE_TYPE.FIELD,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_NUMBER_INDEX,
        groupType: BI.BICst.GROUP.NUMBER_GROUP,
    },
    {
        type: BI.BICst.COLUMN.DATE_CREATED_BY_CALC,
        cls: 'dashboard-dimension-date-cal-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_DATE_CREATED_BY_CALC,
        baseType: BASE_TYPE.CALCULATE,
        dataType: DATA_TYPE.DATE,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.DATE_CREATED_BY_CALC,
        groupType: BI.BICst.DESIGN.GROUP.YMD,
    },
    {
        type: BI.BICst.COLUMN.STRING_CREATED_BY_CALC,
        cls: 'dashboard-dimension-string-cal-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_STRING_CREATED_BY_CALC,
        baseType: BASE_TYPE.CALCULATE,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.STRING_CREATED_BY_CALC,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_CALC,
        cls: 'dashboard-dimension-number-cal-field-font',
        baseType: BASE_TYPE.CALCULATE,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_CAL,
        groupType: BI.BICst.GROUP.NUMBER_GROUP,
    },
    {
        type: BI.BICst.COLUMN.TARGET_NAME,
        cls: 'dashboard-dimension-target-name-field-font',
        baseType: BASE_TYPE.TARGET_NAME,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TARGET_NAME,
        groupType: 28,
    },
    {
        type: BI.BICst.COLUMN.CALCULATE,
        cls: 'dashboard-target-number-cal-field-font',
        transferType: BI.BICst.COLUMN.TRANSFORM_FROM_CALC,
        baseType: BASE_TYPE.CALCULATE,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.CAL_TARGET,
        groupType: BI.BICst.DESIGN.SUMMARY_TYPE.SUM,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_DATE_CREATED_BY_CALC,
        cls: 'dashboard-target-date-cal-field-font',
        baseType: BASE_TYPE.CALCULATE,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_DATE_CREATED_BY_CALC,
        groupType: BI.BICst.DESIGN.GROUP.YMD,
    },
    {
        type: BI.BICst.COLUMN.TRANSFORM_FROM_STRING_CREATED_BY_CALC,
        cls: 'dashboard-target-string-cal-field-font',
        baseType: BASE_TYPE.CALCULATE,
        dataType: DATA_TYPE.NUMBER,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.TRANSFORM_FROM_STRING_CREATED_BY_CALC,
    },
    {
        type: BI.BICst.COLUMN.DATE_FROM_AGG_CALC,
        cls: 'dashboard-dimension-date-cal-agg-field-font',
        baseType: BASE_TYPE.AGG_CALC,
        dataType: DATA_TYPE.DATE,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.DATE_FROM_AGG_CALC,
        groupType: BI.BICst.DESIGN.GROUP.ID_GROUP,
    },
    {
        type: BI.BICst.COLUMN.STRING_FROM_AGG_CALC,
        cls: 'business-model-dimension-string-cal-agg-field-font',
        baseType: BASE_TYPE.AGG_CALC,
        dataType: DATA_TYPE.STRING,
        dimensionType: BI.BICst.DESIGN.DIMENSION_TYPE.STRING_FROM_AGG_CALC,
    },
]

export const SupportCreateCalculateFieldTypeConstant =
    [
        {
            type:BI.BICst.COLUMN.CALCULATE,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.STRING,
            calType:BI.BICst.COLUMN.STRING,
        },
        {
            type:BI.BICst.COLUMN.NUMBER,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.DATE,
            calType:BI.BICst.COLUMN.DATE,
        },
        {
            type:BI.BICst.COLUMN.COUNTER,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.TRANSFORM_FROM_STRING,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.TRANSFORM_FROM_DATE,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.STRING_CREATED_BY_CALC,
            calType:BI.BICst.COLUMN.STRING,
        },
        {
            type:BI.BICst.COLUMN.DATE_CREATED_BY_CALC,
            calType:BI.BICst.COLUMN.DATE,
        },
        {
            type:BI.BICst.COLUMN.TRANSFORM_FROM_STRING_CREATED_BY_CALC,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.TRANSFORM_FROM_DATE_CREATED_BY_CALC,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.STRING_DIMENSION,
            calType:BI.BICst.COLUMN.STRING,
        },
        {
            type:BI.BICst.COLUMN.NUMBER_INDEX,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.NUMBER_DIMENSION,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.DATE_DIMENSION,
            calType:BI.BICst.COLUMN.DATE,
        },
        {
            type:BI.BICst.COLUMN.NUMBER_AGG_INDEX,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.TRANSFORM_FROM_NUMBER_DIMENSION,
            calType:BI.BICst.COLUMN.NUMBER,
        },
        {
            type:BI.BICst.COLUMN.TRANSFORM_FROM_STRING_DIMENSION,
            calType:BI.BICst.COLUMN.NUMBER,
        },
    ]

export const TableIconConstant = [
    {
        type: TableType.ANALYSIS,
        value: 'analysis-table',
    },
    {
        type: TableType.DATABASE,
        value: 'database-table',
    },
    {
        type: TableType.EXCEL,
        value: 'excel-table',
    },
    {
        type: TableType.SQL,
        value: 'sql-table',
    },
    {
        type: TableType.SERVER,
        value: 'database-table',
    },
    {
        type: TableType.JDY,
        value: 'database-table',
    },
    {
        type: TableType.MODEL,
        value: 'business-model',
    },
    {
        type: TableType.OLD_FDL,
        value: 'database-table',
    },
    {
        type: TableType.EXTERNAL,
        value: 'etl-table',
    },
];

export enum PublishStatus {
    NORMAL = 0,
    PUBLISH,
    APPLYING,
}

export const BusinessModelIconConstant = ['business-model'];

export const WidgetConstant = [
    {
        type:BI.BICst.DESIGN.WIDGET.TABLE,
        name:BI.i18nText('BI-Design_Unnamed_Component'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.CROSS_TABLE,
        name:BI.i18nText('BI-Design_Unnamed_Component'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.CHART,
        name:BI.i18nText('BI-Design_Unnamed_Component'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.YEAR,
        name:BI.i18nText('BI-Basic_Year_Fen'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.MONTH,
        name:BI.i18nText('BI-Basic_Year_Month'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.QUARTER,
        name:BI.i18nText('BI-Basic_Year_Quarter'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.DATE,
        name:BI.i18nText('BI-Basic_Date'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.DATE_PANE,
        name:BI.i18nText('BI-Design_Date_Pane'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.DATE_INTERVAL,
        name:BI.i18nText('BI-Design_Date_Interval'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL,
        name:BI.i18nText('BI-Design_Year_Month_Interval'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.STRING,
        name:BI.i18nText('BI-Design_String_DownList'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.STRING_LIST,
        name:BI.i18nText('BI-Design_String_List'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.TREE,
        name:BI.i18nText('BI-Design_Tree_DownList'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.TREE_LABEL,
        name:BI.i18nText('BI-Design_Tree_Label'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.TREE_LIST,
        name:BI.i18nText('BI-Design_Tree_List'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.NUMBER_DROP_DOWN,
        name:BI.i18nText('BI-Design_Number_Drop_Down'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.NUMBER,
        name:BI.i18nText('BI-Design_Number_Interval'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.SINGLE_SLIDER,
        name:BI.i18nText('BI-Design_Single_Slider_Widget'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.INTERVAL_SLIDER,
        name:BI.i18nText('BI-Design_Interval_Slider'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.GENERAL_QUERY,
        name:BI.i18nText('BI-Design_General_Query'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.QUERY,
        name:BI.i18nText('BI-Design_Query'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.RESET,
        name:BI.i18nText('BI-Design_Reset'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.CLEAR,
        name:BI.i18nText('BI-Design_Clear'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.CONTENT,
        name:BI.i18nText('BI-Design_Content_Widget'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.IMAGE,
        name:BI.i18nText('BI-Design_Image_Widget'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.WEB,
        name:BI.i18nText('BI-Design_Web_Widget'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.TAB,
        name:BI.i18nText('BI-Design_Tab_Widget'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.COMBINE,
        name:BI.i18nText('BI-Design_Widget_Combine'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.FREEZE,
        name:BI.i18nText('BI-Design_Freeze_Widget'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.TIME_GROUP,
        name:BI.i18nText('BI-Design_Button_Group_Text'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.STRING_GROUP,
        name:BI.i18nText('BI-Design_Button_Group_Text'),
    },
    {
        type:BI.BICst.DESIGN.WIDGET.AI,
        name:BI.i18nText('BI-Design_AI_Diagnosis'),
    },
];

export const NumberControlWidgetsConstant = [
    {
        cls: 'widget-number-drop-down-filter-font',
        value:BI.BICst.DESIGN.WIDGET.NUMBER_DROP_DOWN,
        title: BI.i18nText('BI-Design_Number_Drop_Down_Widget'),
        text: BI.i18nText('BI-Design_Number_Drop_Down'),
    },
    {
        cls: 'widget-number-interval-filter-font',
        value:BI.BICst.DESIGN.WIDGET.NUMBER,
        title: BI.i18nText('BI-Design_Number_Widget'),
        text: BI.i18nText('BI-Design_Number_Widget_Text'),
    },
    {
        cls: 'widget-interval-slider-filter-font',
        value:BI.BICst.DESIGN.WIDGET.INTERVAL_SLIDER,
        title: BI.i18nText('BI-Design_Interval_Slider_Widget'),
        text: BI.i18nText('BI-Design_Interval_Slider_Widget_Text'),
    },
];

export const StringControlWidgetsConstant = [
    {
        cls: 'widget-string-filter-font',
        value:BI.BICst.DESIGN.WIDGET.STRING,
        title: BI.i18nText('BI-Design_String_DownList_Widget'),
        text: BI.i18nText('BI-Design_String_DownList_Widget_Text'),
    },
    {
        cls: 'widget-list-string-filter-font',
        value:BI.BICst.DESIGN.WIDGET.STRING_LIST,
        title: BI.i18nText('BI-Design_String_List_Widget'),
        text: BI.i18nText('BI-Design_String_List_Widget_Text'),
    },
    {
        cls: 'widget-string-button-group-filter-font',
        value:BI.BICst.DESIGN.WIDGET.STRING_GROUP,
        title: BI.i18nText('BI-Design_Button_Group'),
        text: BI.i18nText('BI-Design_Button_Group_Text'),
    },
];

export const TimeControlWidgetsConstant = [
    {
        cls: 'widget-year-filter-font',
        value:BI.BICst.DESIGN.WIDGET.YEAR,
        title: BI.i18nText('BI-Design_Year_Widget'),
        text: BI.i18nText('BI-Design_Year_Widget_Text'),
    },
    {
        cls: 'widget-month-filter-font',
        value:BI.BICst.DESIGN.WIDGET.MONTH,
        title: BI.i18nText('BI-Design_Month_Widget'),
        text: BI.i18nText('BI-Design_Month_Widget_Text'),
    },
    {
        cls: 'widget-quarter-filter-font',
        value:BI.BICst.DESIGN.WIDGET.QUARTER,
        title: BI.i18nText('BI-Design_Quarter_Widget'),
        text: BI.i18nText('BI-Design_Quarter_Widget_Text'),
    },
    {
        cls: 'widget-date-filter-font',
        value:BI.BICst.DESIGN.WIDGET.DATE,
        title: BI.i18nText('BI-Design_Date_Widget'),
        text: BI.i18nText('BI-Design_Date_Widget_Text'),
    },
    {
        cls: 'widget-data-pane-filter-font',
        value:BI.BICst.DESIGN.WIDGET.DATE_PANE,
        title: BI.i18nText('BI-Design_Date_Pane_Widget'),
        text: BI.i18nText('BI-Design_Date_Pane_Widget_Text'),
    },
    {
        cls: 'widget-data-section-filter-font',
        value:BI.BICst.DESIGN.WIDGET.DATE_INTERVAL,
        title: BI.i18nText('BI-Design_Date_Interval_Widget'),
        text: BI.i18nText('BI-Design_Date_Interval_Widget_Text'),
    },
    {
        cls: 'widget-data-year-month-section-filter-font',
        value:BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL,
        title: BI.i18nText('BI-Design_Year_Month_Interval_Widget'),
        text: BI.i18nText('BI-Design_Year_Month_Interval_Widget_Text'),
    },
    {
        cls: 'widget-date-button-group-filter-font',
        value:BI.BICst.DESIGN.WIDGET.TIME_GROUP,
        title: BI.i18nText('BI-Design_Button_Group'),
        text: BI.i18nText('BI-Design_Button_Group_Text'),
    },
];

export const TreeControlWidgetsConstant = [
    {
        cls: 'widget-tree-filter-font',
        value:BI.BICst.DESIGN.WIDGET.TREE,
        title: BI.i18nText('BI-Design_Tree_DownList_Widget'),
        text: BI.i18nText('BI-Design_Tree_DownList_Widget_Text'),
    },
    {
        cls: 'widget-label-tree-filter-font',
        value:BI.BICst.DESIGN.WIDGET.TREE_LABEL,
        title: BI.i18nText('BI-Design_Tree_Label_Widget'),
        text: BI.i18nText('BI-Design_Tree_Label_Widget_Text'),
    },
    {
        cls: 'widget-list-tree-filter-font',
        value:BI.BICst.DESIGN.WIDGET.TREE_LIST,
        title: BI.i18nText('BI-Design_Tree_List_Widget'),
        text: BI.i18nText('BI-Design_Tree_List_Widget_Text'),
    },
];

export const NumberControlDefaultValueConstant = [
    {
        value: OriginDefaultValue.firstOrMinValue,
        text: BI.i18nText('BI-Design_List_Min_Item'),
    },
    {
        value: OriginDefaultValue.lastOrMaxValue,
        text: BI.i18nText('BI-Design_List_Max_Item'),
    },
];

export const TimeControlDefaultValueConstant = [
    {
        value: OriginDefaultValue.firstOrMinValue,
        text: BI.i18nText('BI-Design_List_Min_Date'),
    },
    {
        value: OriginDefaultValue.lastOrMaxValue,
        text: BI.i18nText('BI-Design_List_Max_Date'),
    },
];

export const StringControlDefaultValueConstant = [
    {
        value: OriginDefaultValue.firstOrMinValue,
        text: BI.i18nText('BI-Design_List_First_Item'),
    },
    {
        value: OriginDefaultValue.lastOrMaxValue,
        text: BI.i18nText('BI-Design_List_Last_Item'),
    },
];

export const ControlDimensionConfConstant = {
    id: null,
    fieldId: null,
    name: null,
    type: null,
    sort: {
        type: BI.BICst.DESIGN.SORT.FILTER_ASC,
        targetFieldId: null,
    },
    filter: null,
};

export const CUSTOM_FIELD_CONFIG = {
    AES_SORT_TYPE: 0,
    DESC_SORT_TYPE: 1,
};

export const COUNT_FIELD_ID = 'count-field-id'

export enum BusinessModelFieldResourceType {
    INDEX = 65,
    DIMENSION,
}

export enum MeasureType {
    NEW = 1, // 新生成的字段，如添加计算字段、复制
    PARAMETER, // 参数字段
    ORIGIN, // 原始字段上的操作，不是新生成的字段，如重命名、地理角色、钻取、明细过滤、转为维度/指标
    BUSINESS_MODEL, // 业务模型
}

export const DimensionStringItemConstant = [
    [
        {
            text: BI.i18nText('BI-Basic_In'),
            $testId: 'bi-dimension-string-filter-item-belong',
            value: BI.BICst.ANALYSIS_FILTER_STRING.BELONG_VALUE,
            cls: 'dot-e-font',
        },
        {
            text: BI.i18nText('BI-Basic_Not_In'),
            $testId: 'bi-dimension-string-filter-item-not-belong',
            value: BI.BICst.ANALYSIS_FILTER_STRING.NOT_BELONG_VALUE,
            cls: 'dot-e-font',
        },
    ],
    [
        {
            text: BI.i18nText('BI-Basic_Contain'),
            $testId: 'bi-dimension-string-filter-item-contain',
            value: BI.BICst.ANALYSIS_FILTER_STRING.CONTAIN,
            cls: 'dot-e-font',
        },
        {
            text: BI.i18nText('BI-Basic_Not_Contain'),
            $testId: 'bi-dimension-string-filter-item-not-contain',
            value: BI.BICst.ANALYSIS_FILTER_STRING.NOT_CONTAIN,
            cls: 'dot-e-font',
        },
    ],
    [
        {
            text: BI.i18nText('BI-Basic_Is_Null'),
            $testId: 'bi-dimension-string-filter-item-null',
            value: BI.BICst.ANALYSIS_FILTER_STRING.IS_NULL,
            cls: 'dot-e-font',
        },
        {
            text: BI.i18nText('BI-Basic_Not_Null'),
            $testId: 'bi-dimension-string-filter-item-not-null',
            value: BI.BICst.ANALYSIS_FILTER_STRING.NOT_NULL,
            cls: 'dot-e-font',
        },
    ],
    [
        {
            text: BI.i18nText('BI-Basic_Begin_With'),
            $testId: 'bi-dimension-string-filter-item-begin-with',
            value: BI.BICst.ANALYSIS_FILTER_STRING.BEGIN_WITH,
            cls: 'dot-e-font',
        },
        {
            text: BI.i18nText('BI-Basic_End_With'),
            $testId: 'bi-dimension-string-filter-item-end-with',
            value: BI.BICst.ANALYSIS_FILTER_STRING.END_WITH,
            cls: 'dot-e-font',
        },
    ],
    [
        {
            text: BI.i18nText('BI-Basic_Not_Begin_With'),
            $testId: 'bi-dimension-string-filter-item-not-begin-with',
            value: BI.BICst.ANALYSIS_FILTER_STRING.NOT_BEGIN_WITH,
            cls: 'dot-e-font',
        },
        {
            text: BI.i18nText('BI-Basic_Not_End_With'),
            $testId: 'bi-dimension-string-filter-item-not-end-with',
            value: BI.BICst.ANALYSIS_FILTER_STRING.NOT_END_WITH,
            cls: 'dot-e-font',
        },
    ],
    [
        {
            text: BI.i18nText('BI-Basic_String_Top_N'),
            $testId: 'bi-dimension-string-filter-item-top-n',
            value: BI.BICst.ANALYSIS_FILTER_STRING.TOP_N,
            cls: 'dot-e-font',
        },
        {
            text: BI.i18nText('BI-Basic_String_Bottom_N'),
            $testId: 'bi-dimension-string-filter-item-end-n',
            value: BI.BICst.ANALYSIS_FILTER_STRING.BOTTOM_N,
            cls: 'dot-e-font',
        },
    ],
];

export enum DimensionFilterLevel {
    /** 后端兼容上的层级默认不计算为0 */
    ZERO = 0,
    /** 第一层级 */
    FIRST = 1,
    /** 兼容用 1.5层级 */
    OneOOne = 101,
    /** 第二层级 */
    SECOND = 2,
    /** 第三层级 */
    THIRD = 3,
    /** 第四层级 */
    FOURTH = 4,
}

export const controlTypes = [
    BI.BICst.DESIGN.WIDGET.STRING,
    BI.BICst.DESIGN.WIDGET.STRING_LIST,
    BI.BICst.DESIGN.WIDGET.NUMBER_DROP_DOWN,
    BI.BICst.DESIGN.WIDGET.NUMBER,
    BI.BICst.DESIGN.WIDGET.SINGLE_SLIDER,
    BI.BICst.DESIGN.WIDGET.INTERVAL_SLIDER,
    BI.BICst.DESIGN.WIDGET.DATE_INTERVAL,
    BI.BICst.DESIGN.WIDGET.MONTH,
    BI.BICst.DESIGN.WIDGET.QUARTER,
    BI.BICst.DESIGN.WIDGET.TREE,
    BI.BICst.DESIGN.WIDGET.TREE_LIST,
    BI.BICst.DESIGN.WIDGET.TREE_LABEL,
    BI.BICst.DESIGN.WIDGET.YEAR,
    BI.BICst.DESIGN.WIDGET.DATE,
    BI.BICst.DESIGN.WIDGET.DATE_PANE,
    BI.BICst.DESIGN.WIDGET.YEAR_MONTH_INTERVAL,
    BI.BICst.DESIGN.WIDGET.GENERAL_QUERY,
    BI.BICst.DESIGN.WIDGET.TIME_GROUP,
    BI.BICst.DESIGN.WIDGET.STRING_GROUP,
];

export enum DetailDateType {
    LAST_SAME_PERIOD = 1, // 同一步长的上一区间
    CUSTOM_TIME, // 自定义时间
    SAME_PERIOD, // 同一区间
}

export enum RelationType {
    /**
     *  一对一
     */
    ONE_TO_ONE = 1,
    /**
     * 一对多
     */
    ONE_TO_MANY = 2,
    /**
     * 多对一
     */
    MANY_TO_ONE = 3,
}
/**
 * 预览计算类型 PREVIEW_CAL_LIMIT
 */
export enum PreviewCalLimit {
    /**
     * 全部
     */
    ALL = 1,
    /**
     * 10w
     */
    PART_FEW = 2,
    /**
     * 1000w
     */
    PART_LARGE,
}
