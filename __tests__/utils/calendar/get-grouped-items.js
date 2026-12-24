import { getGroupedItems, getGroupOrders } from 'lib/utility/calendar'
import {orderedGroups, dimensionItems} from '../../../__fixtures__/groupOrderAndItemDimentions'

describe('getGroupedItems', () => {
  it('works as expected', () => {
    expect(getGroupedItems(dimensionItems,orderedGroups)).toMatchSnapshot()
  })
  it('keeps each group with its own items when the ids are not in ascending order', () => {
    const groupOrders = getGroupOrders([{ id: 30, stackItems: true }, { id: 10 }], { groupIdKey: 'id' })
    const items = [
      { id: 'a', dimensions: { order: groupOrders[30] } },
      { id: 'b', dimensions: { order: groupOrders[10] } }
    ]
    const groupedItems = getGroupedItems(items, groupOrders)
    expect(groupedItems[0]).toEqual({ index: 0, group: { id: 30, stackItems: true }, items: [items[0]] })
    expect(groupedItems[1]).toEqual({ index: 1, group: { id: 10 }, items: [items[1]] })
  })
})
