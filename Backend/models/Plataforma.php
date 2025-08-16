<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "plataforma".
 *
 * @property int $plataforma_id
 * @property string $nombre
 *
 * @property Pelicula[] $peliculas
 * @property Streaming[] $streamings
 */
class Plataforma extends \yii\db\ActiveRecord
{
    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'plataforma';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['nombre'], 'required'],
            [['nombre'], 'string', 'max' => 20],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'plataforma_id' => 'Plataforma ID',
            'nombre' => 'Nombre',
        ];
    }

    /**
     * Gets query for [[Peliculas]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPeliculas()
    {
        return $this->hasMany(Pelicula::class, ['pelicula_id' => 'pelicula_id'])->viaTable('streaming', ['plataforma_id' => 'plataforma_id']);
    }

    /**
     * Gets query for [[Streamings]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStreamings()
    {
        return $this->hasMany(Streaming::class, ['plataforma_id' => 'plataforma_id']);
    }
}
