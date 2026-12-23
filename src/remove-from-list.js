import { NotImplementedError } from '../extensions/index.js';

/**
 * Given a singly linked list of integers l and an integer k,
 * remove all elements from list l that have a value equal to k.
 *
 * @param {List} l
 * @param {Number} k
 * @return {List}
 *
 * @example
 * For l = [3, 1, 2, 3, 4, 5] and k = 3,
 * the output should be [1, 2, 4, 5]
 *
 * Singly - linked lists are already defined with this interface
 * function ListNode(x) {
 *   this.value = x;
 *   this.next = null;
 * }
 */

export default function removeKFromList( l, k ) {
  if(l === null || l === undefined)
    return l;
  while(l.value == k);
  {
    if(l.next)
      l = l.next;
    else
    {
      l = null;
      return l;
    }
  }
  let ptr = l;
  while(ptr.next !== null && ptr.next !== undefined)
  {
    if(ptr.next.value == k)
    {
      if(ptr.next.next)
      {
        ptr.next = ptr.next.next;
      }
      else
      {
        ptr.next = null;
        return l;
      }
    }
    ptr = ptr.next;
  }
  return l;
}
