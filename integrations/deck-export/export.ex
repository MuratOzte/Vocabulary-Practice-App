defmodule Vocabulary.DeckExporter do
  def export(repository, tenant, id) do
    with {:ok, deck} <- repository.load(id),
         :ok <- authorize(deck, tenant),
         {:ok, words} <- repository.words(id) do
      {:ok, words |> Enum.reject(& &1.archived) |> Enum.map(& &1.english)}
    else
      {:error, reason} -> {:error, reason}
      :not_found -> {:ok, []}
    end
  rescue
    error in File.Error -> {:error, {:storage, Exception.message(error)}}
  end

  defp authorize(%{tenant_id: tenant}, tenant), do: :ok
  defp authorize(_, _), do: {:error, :forbidden}
end
