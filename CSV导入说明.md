# CSV 文件导入说明

## 文件说明

已根据 `supabase-init.sql` 生成了以下 CSV 文件：

1. **categories.csv** - 分类表数据
2. **tags.csv** - 标签表数据  
3. **notes.csv** - 笔记表数据
4. **note_tags.csv** - 笔记标签关联表数据

## 导入顺序

由于表之间存在外键关系，请按以下顺序导入：

1. **categories.csv** （必须先导入，因为 notes 表引用它）
2. **tags.csv** （必须先导入，因为 note_tags 表引用它）
3. **notes.csv** （依赖 categories 表）
4. **note_tags.csv** （依赖 notes 和 tags 表）

## 字段说明

### categories.csv
- `id`: UUID，留空由系统自动生成
- `name`: 分类名称（必填）
- `created_at`: 创建时间，格式：YYYY-MM-DD HH:mm:ss

### tags.csv
- `id`: UUID，留空由系统自动生成
- `name`: 标签名称（必填）
- `created_at`: 创建时间，格式：YYYY-MM-DD HH:mm:ss

### notes.csv
- `id`: UUID，留空由系统自动生成
- `title`: 笔记标题（必填）
- `content`: 笔记内容（可选）
- `category_id`: 分类ID，引用 categories 表的 id（可选，导入后可在系统中关联）
- `created_at`: 创建时间，格式：YYYY-MM-DD HH:mm:ss
- `updated_at`: 更新时间，格式：YYYY-MM-DD HH:mm:ss

### note_tags.csv
- `id`: UUID，留空由系统自动生成
- `note_id`: 笔记ID，引用 notes 表的 id（必填，需要先导入 notes）
- `tag_id`: 标签ID，引用 tags 表的 id（必填，需要先导入 tags）
- `created_at`: 创建时间，格式：YYYY-MM-DD HH:mm:ss

## 注意事项

1. **表头格式**：所有表头只包含字母、数字、下划线和连字符，符合导入要求
2. **日期格式**：所有日期时间字段使用 `YYYY-MM-DD HH:mm:ss` 格式
3. **外键关系**：导入 notes 和 note_tags 时，需要先确保关联的分类和标签已存在
4. **UUID 字段**：id 字段留空，系统会自动生成 UUID
5. **空值处理**：可选字段可以留空（如 category_id）

## 使用建议

1. 先导入 categories.csv 和 tags.csv
2. 导入后记录系统生成的 ID
3. 在 notes.csv 中填入对应的 category_id（如果需要）
4. 导入 notes.csv
5. 在 note_tags.csv 中填入对应的 note_id 和 tag_id
6. 最后导入 note_tags.csv

或者，如果系统支持自动关联，可以先导入基础数据，然后在系统中手动建立关联关系。

