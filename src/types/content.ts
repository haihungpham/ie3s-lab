/** What every item in a folder of src/content has. */
export interface ContentItem {
  id: string;
  /** The name of the item's file, which the editing marks and the links between items use. */
  file: string;
  slug: string;
  show?: boolean;
  order?: number;
}
