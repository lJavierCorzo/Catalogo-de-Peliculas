<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "streaming".
 *
 * @property int $pelicula_id
 * @property int $plataforma_id
 * @property string|null $disponibilidad
 *
 * @property Pelicula $pelicula
 * @property Plataforma $plataforma
 */
class Streaming extends \yii\db\ActiveRecord
{
    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'streaming';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['pelicula_id', 'plataforma_id'], 'required'],
            [['pelicula_id', 'plataforma_id'], 'integer'],
            [['disponibilidad'], 'safe'],
            [['pelicula_id', 'plataforma_id'], 'unique', 'targetAttribute' => ['pelicula_id', 'plataforma_id']],
            [['plataforma_id'], 'exist', 'skipOnError' => true, 'targetClass' => Plataforma::class, 'targetAttribute' => ['plataforma_id' => 'plataforma_id']],
            [['pelicula_id'], 'exist', 'skipOnError' => true, 'targetClass' => Pelicula::class, 'targetAttribute' => ['pelicula_id' => 'pelicula_id']],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'pelicula_id' => 'Pelicula ID',
            'plataforma_id' => 'Plataforma ID',
            'disponibilidad' => 'Disponibilidad',
        ];
    }

    /**
     * Gets query for [[Pelicula]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPelicula()
    {
        return $this->hasOne(Pelicula::class, ['pelicula_id' => 'pelicula_id']);
    }

    /**
     * Gets query for [[Plataforma]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPlataforma()
    {
        return $this->hasOne(Plataforma::class, ['plataforma_id' => 'plataforma_id']);
    }
}
