import { useEffect, useMemo, useState, useTransition } from "react";

export function usePaginacion(
  urlBase,
  { paginaInicial, offset, cache, extraSearchParams } = {}
) {
  const searchParams = useMemo(
    () => new URLSearchParams(extraSearchParams),
    [extraSearchParams]
  );
  const [render, setRender] = useState(Symbol());
  const [pendiente, startTransition] = useTransition();
  const [pagina, setPagina] = useState(paginaInicial ?? 1);
  const [ultimaPagina, setUltimaPagina] = useState();
  /**
   * @type {[data: Tarea[], setData: React.Dispatch<React.StateAction<Tareas[]>>]}
   */
  const [data, setData] = useState(cache ?? []);

  useEffect(() => {
    startTransition(() => {
      searchParams.set("_page", pagina);
      searchParams.set("_per_page", offset ?? 5);
      return fetch(urlBase + "?" + searchParams.toString())
        .then((res) => res.json())
        .then(({ last, data }) =>
          startTransition(() => {
            setData(
              data.map((tarea) => ({
                ...tarea,
                vencimiento: new Date(tarea.vencimiento),
              }))
            );
            setUltimaPagina(last);
          })
        );
    });
  }, [pagina, offset, urlBase, searchParams, render]);

  function siguiente() {
    if (pagina < ultimaPagina) {
      setPagina(pagina + 1);
    }
  }

  function anterior() {
    if (pagina > 1) {
      setPagina(pagina - 1);
    }
  }

  function haySiguiente() {
    return pagina < ultimaPagina;
  }

  function hayAnterior() {
    return pagina > 1;
  }

  function irAPagina(num) {
    if (num >= 1 && num <= ultimaPagina) {
      setPagina(num);
    }
  }

  function actualizar() {
    setRender(Symbol());
  }

  return {
    data,
    pagina,
    offset,
    pendiente,
    ultimaPagina,
    siguiente,
    haySiguiente,
    anterior,
    hayAnterior,
    irAPagina,
    actualizar,
  };
}
