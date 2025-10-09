# BI Custom Filter Widget(Component) Plugin

A FineBI plugin that provides custom filter widgets, including text filter widgets， date filter widgets and number filter widgets for enhanced data filtering capabilities.

## Project Overview

This plugin extends FineBI with two custom filter components:

- **Text Filter Widget** (`ControlStringSingle`): Single-select dropdown text filtering
- **Date Filter Widget** (`ControlDateInterval`): Date range selection filtering

**Plugin Version**: `1.1.7.20241227`  
**Compatibility**: FineBI 6.0+, FineReport 11.0

## Features

### Text Filter Widget

- Single-select dropdown filtering
- Custom value list support
- Parameter binding
- Data source field binding
- Search and pagination support

### Date Filter Widget

- Date range selection
- Multiple date formats (year-month-day, year-month, quarter)
- Dynamic date calculation
- Date range constraints
- Year-month highlighting

### Number Filter Widget

## Quick Start

### Prerequisites

- Java JDK 8+
- Apache Ant
- Node.js and npm/yarn
- FineBI 6.0+ or FineReport 11.0+

### Build Steps

1. **Configure Build Environment**

   Modify paths in `build.xml`:

   ```xml
   <property name="jdk.home" value="YOUR_JDK_PATH"/>
   <property name="reportLibs" value="YOUR_BI_JAR_PATH"/>
   ```

2. **Build Frontend Code**

   ```bash
   cd src/web
   npm install
   npm run build
   ```

   This generates `plugin.js` and `plugin.css` files in `src/main/resources`.

3. **Build Plugin Package**

   ```bash
   ant jar
   ```

   This creates the plugin folder and zip package.

4. **Install Plugin**

   - Upload the generated zip package to FineBI system
   - Install the plugin in plugin management page
   - Restart FineBI service

## Project Structure

```
plugin-bi-custom-filter-widget/
├── src/
│   ├── main/
│   │   ├── java/com/finebi/plugin/custom/filter/    # Java backend code
│   │   │   ├── CustomFilterWidgetProvider.java      # Filter widget provider
│   │   │   ├── WidgetComponent.java                 # Component resource manager
│   │   │   ├── WidgetToolComponent.java             # Tool component
│   │   │   └── ...
│   │   └── resources/com/finebi/plugin/web/         # Frontend resources
│   │       ├── js/plugin.js                         # Frontend JS code
│   │       └── css/plugin.css                       # Frontend CSS styles
│   └── web/                                         # Frontend development project
│       ├── src/
│       │   ├── index.tsx                            # Entry file
│       │   ├── core/                                # Core modules
│       │   └── modules/                             # Feature modules
│       │       ├── filterWidget/                    # Text filter widget
│       │       └── timeFilterWidget/                # Date filter widget
│       ├── webpack/                                 # Build configuration
│       └── package.json                             # Dependencies
├── plugin.xml                                       # Plugin configuration
├── pom.xml                                          # Maven configuration
└── build.xml                                        # Ant build configuration
```

## Core Components

### Backend Components

#### CustomFilterWidgetProvider

- **Purpose**: Provider class for custom filter widgets
- **Type**: `bi.custom.string_control.single.customfilterstring`
- **Icon**: Uses Amap API icon
- **Features**: Supports preview and edit modes

#### WidgetComponent & WidgetToolComponent

- **Purpose**: Manage frontend resource file loading
- **Resources**: Load `plugin.js` and `plugin.css`

### Frontend Components

#### ControlStringSingle (Text Filter Widget)

- **xtype**: `bi.custom.string_control.single.customfilterstring`
- **Purpose**: Single-select dropdown text filtering
- **Features**: 
  - Search filtering support
  - Custom value list support
  - Data source binding
  - Disabled state support

#### ControlDateInterval (Date Filter Widget)

- **xtype**: `bi.customfilterwidget.date_interval_control`
- **Purpose**: Date range selection filtering
- **Features**:
  - Multiple date formats
  - Dynamic date calculation
  - Year-month highlighting
  - Date range constraints

## Development Guide

### Frontend Development

1. **Development Environment Setup**

   ```bash
   cd src/web
   npm install
   npm run dev
   ```

2. **Code Structure**

   - `src/index.tsx`: Register all components
   - `src/modules/`: Feature modules
   - `src/core/`: Core utilities and decorators

3. **Build and Deploy**

   ```bash
   npm run build
   ```

### Backend Development

1. **Java Code Structure**
   - Extend `AbstractCustomFilterWidgetProvider`
   - Implement required interface methods
   - Configure component type and resources

2. **Plugin Configuration**
   - Register components in `plugin.xml`
   - Configure version and dependency information

## Configuration

### plugin.xml Configuration

```xml
<plugin>
    <id>com.finebi.plugin.customedFilterWidget</id>
    <name>Custom Filter Widget Plugin</name>
    <version>1.1.7.20241227</version>
    <env-version>11.0~11.0</env-version>
    <bi-env-version>6.0~</bi-env-version>
    <!-- Component registration -->
    <extra-core>
        <CustomFilterWidgetProvider class="com.finebi.plugin.custom.filter.CustomFilterWidgetProvider"/>
    </extra-core>
</plugin>
```

### Build Configuration

- **Maven**: Dependency management and Java compilation
- **Ant**: Plugin packaging and deployment
- **Webpack**: Frontend code building

# How to create a customed filter widget

To create a custom filter widget in the plugin, you need to implement a subclass that extends AbstractCustomFilterWidgetProvider. For example, here is how a custom text filter component can be structured:

```java
public class CustomStringFilterWidgetProvider extends AbstractCustomFilterWidgetProvider {
    /**
     * The name of the custom filter widget
     */
    @Override
    public String getName() {
        return "custom_string_filter_widget";
    }
 
    /**
     * xType of the custom filter widget used in the frontend
     */
    @Override
    public String getType() {
        return "bi.customfilterwidget.date_interval_control";
    }
 
    /**
     * Server address of the Icon
     */
    @Override
    public String getIcon() {
        return "http://webapi.amap.com/theme/v1.3/mapinfo_05.png";
    }
 
    /**
     * Custom options (can be empty)
     */
    @Override
    public String getCustomTool() {
        return "";
    }
 
    /**
     * Can be empty
     */
    @Override
    public String getPreviewPageHTML(OperationContext context) {
        return "";
    }
 
    /**
     * Can be empty
     */
    @Override
    public String getEditPageHTML(OperationContext context) {
        return "";
    }
 
    @Override
    public AssembleComponent previewClient(OperationContext context) {
        return WidgetComponent.KEY;
    }
 
    /**
     * The type of field that the filter widget applies to
     * For custom text filter widget, use BICommonConstants.COLUMN.STRING
     * For custom date range filter widget, use BICommonConstants.COLUMN.DATE
     * For custom number filter widget, use BICommonConstants.COLUMN.NUMBER
     */
    @Override
    public int getFilterFieldType() {
        return BICommonConstants.COLUMN.DATE;
    }
}
```

Then you need to register this class in plugin.xml:

```xml
<extra-core>
    <CustomFilterWidgetProvider class="your fully qualified class name"
<extra-core>
```

Other files can remain unchanged.

# Endpoints to retrieve the earliest and latest time

### Endpoint

POST /v5/cache/controller/default/value

### Request Parameters And Response

The request parameters and response structure are consistent with the existing `year filter component`, but the type needs to be specified as `102`. This value indicates the custom date range filter component.

![](.\pic\EarliestLatestTime.png)

`originDefaultValue`: 

- `1` : Earliest time in the list.
- `2`: Latest time in the list

![](.\pic\type.png)

## Important Notes

1. Ensure Java version is JDK 8+
2. Configure correct BI jar path before building
3. Frontend code must be committed to `src/main/resources` after building
4. Restart FineBI service after plugin installation
5. Ensure FineBI version compatibility

