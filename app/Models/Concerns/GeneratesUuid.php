<?php

namespace App\Models\Concerns;

use Ramsey\Uuid\Uuid;

trait GeneratesUuid
{
    /**
     * Automatically assign UUID values to configured columns when creating.
     */
    protected static function bootGeneratesUuid(): void
    {
        static::creating(function ($model) {
            foreach ($model->uuidColumns() as $column) {
                if (! $model->getAttribute($column)) {
                    $model->setAttribute($column, Uuid::uuid7()->toString());
                }
            }
        });
    }

    /**
     * Columns that should receive UUIDs. Override with $uuidColumns on the model.
     *
     * @return array<int, string>
     */
    protected function uuidColumns(): array
    {
        return property_exists($this, 'uuidColumns') ? (array) $this->uuidColumns : ['uuid'];
    }
}
