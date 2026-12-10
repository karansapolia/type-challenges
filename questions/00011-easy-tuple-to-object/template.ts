type TupleToObject<T extends readonly PropertyKey[]> = {
  [Elem in T[number]]: Elem
}
